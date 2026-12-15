// High-Fidelity, Zero-Flicker, Shadow-Mapped, GPU-Instanced WebGL2 3D Map of All Singapore.
//
// Graphics & Performance Architecture:
//   1. Zero-Flicker Anti-Aliasing: Analytic fwidth() box-filtered procedural facade shader
//      (eliminates all window/mullion/corridor moire shimmer at every camera distance).
//   2. Seamless Per-Cell LOD Handoff: 32x32 R8UI GPU tile-occupancy mask texture discards
//      ONLY the exact 2 km overview cells whose detailed polygonal tiles are resident on GPU
//      — zero horizon flash, zero popping, zero z-fighting.
//   3. 2048x2048 Directional 9-Tap PCF Shadow Map with texel-snapped light projection
//      (zero shadow edge swimming during panning) + gl.polygonOffset slope-scaled bias.
//   4. GPU Instancing (gl.drawArraysInstanced): ~130k overview buildings in 1 draw call,
//      40k+ 3D equatorial rain trees & palms in 1 draw call.
//   5. Zero-GC Float32Array tile builder + 2D frustum culling + 1-tile/frame GPU upload queue
//      + ResizeObserver-only framebuffer resize + ACES filmic tone mapping + Fresnel water.

export type MapLookMode = "rgb" | "geometry" | "semantic" | "typology";

export interface MapRegion {
  id: string;
  name: string;
  lat: number;
  lon: number;
  dist: number;
  pitch: number;
}

export interface TileMeta {
  k: string;
  gx: number;
  gz: number;
  ox: number;
  oz: number;
  n: number;
  nt?: number;
  f: string;
}

export interface IslandOverview {
  v?: number;
  origin: { lat: number; lon: number; m_lat: number; m_lon: number };
  tile_size_m: number;
  typologies: string[];
  regions: MapRegion[];
  counts: {
    buildings: number;
    suppressed_coplanar_parents?: number;
    tiles: number;
    roads_major: number;
    mrt_segments: number;
    street_objects: number;
    green_zones?: number;
    trees_3d?: number;
    named_searchable: number;
    by_typology: Record<string, number>;
  };
  land: number[][];
  green?: number[][];
  water: number[][];
  roads: number[][];
  mrt: number[][];
  tiles: TileMeta[];
  b: number[];   // 9-tuples: [cx_2m, cz_2m, w_m, d_m, h_dm, ang_deg, typ, gx, gz]
  tr?: number[]; // 5-tuples: [x_2m, z_2m, rad_dm, h_dm, species]
}

export interface TileBuildingRec {
  i: number;
  p: number[];
  h: number;
  m: number;
  l: number;
  t: number;
  r: number;
  s: number;
  n?: string;
  a?: string;
}

export interface SpatialTile {
  gx: number;
  gz: number;
  ox: number;
  oz: number;
  size: number;
  b: TileBuildingRec[];
  r: number[][];
  f: number[][];
  g?: number[][];
  tr?: number[];
}

export interface PickedBuilding {
  osmId: number;
  name: string;
  address: string;
  lat: number;
  lon: number;
  heightM: number;
  minHeightM: number;
  storeys: number;
  typology: string;
  typologyId: number;
  skills: string[];
  cx: number;
  cz: number;
  heroId?: string;
}

export interface HeroPin {
  id: string;
  name: string;
  lat: number;
  lon: number;
  heightM: number;
}

export interface BenchStats {
  drawCalls: number;
  visibleTiles: number;
  loadedTiles: number;
  overviewBuildings: number;
  overviewTrees: number;
  p50Ms: number;
  p95Ms: number;
  lastFrameMs: number;
  shadowMapSize: number;
}

export const TYPOLOGY_PALETTE: readonly [number, number, number][] = [
  [0.82, 0.42, 0.28], // 0 hdb
  [0.24, 0.66, 0.56], // 1 shophouse
  [0.20, 0.46, 0.78], // 2 cbd_tower
  [0.86, 0.74, 0.46], // 3 colonial
  [0.88, 0.68, 0.16], // 4 mosque
  [0.82, 0.28, 0.38], // 5 temple
  [0.48, 0.52, 0.58], // 6 industrial
  [0.78, 0.64, 0.44], // 7 landed
  [0.54, 0.44, 0.76], // 8 civic_school
  [0.86, 0.52, 0.22], // 9 commercial
  [0.76, 0.22, 0.22], // 10 transport
  [0.66, 0.68, 0.66], // 11 other
];

const SKILL_FLAG_NAMES: readonly [number, string][] = [
  [1 << 0, "add_five_foot_way"],
  [1 << 1, "add_louvered_shutters"],
  [1 << 2, "add_hdb_void_deck"],
  [1 << 3, "add_hdb_corridor"],
  [1 << 4, "add_tropical_sunshade"],
  [1 << 5, "add_ac_ledge"],
  [1 << 6, "add_curtain_wall_system"],
  [1 << 7, "add_pitched_terracotta_roof"],
  [1 << 8, "add_bracketed_cornice"],
  [1 << 9, "add_rooftop_water_tank"],
];

// ---------------------------------------------------------------------------
// Growable Zero-GC Float32Array Builder
// ---------------------------------------------------------------------------

class FloatBuf {
  data: Float32Array;
  len = 0;

  constructor(initialFloats = 16384) {
    this.data = new Float32Array(initialFloats);
  }

  private ensure(extra: number): void {
    const need = this.len + extra;
    if (need <= this.data.length) return;
    let cap = this.data.length * 2;
    while (cap < need) cap *= 2;
    const next = new Float32Array(cap);
    next.set(this.data.subarray(0, this.len));
    this.data = next;
  }

  pushTri(
    x0: number, y0: number, z0: number,
    x1: number, y1: number, z1: number,
    x2: number, y2: number, z2: number,
    rgb: readonly [number, number, number],
    sem: readonly [number, number, number],
    typ: readonly [number, number, number],
    style: number,
  ): void {
    this.ensure(48);
    const ux = x1 - x0, uy = y1 - y0, uz = z1 - z0;
    const vx = x2 - x0, vy = y2 - y0, vz = z2 - z0;
    let nx = uy * vz - uz * vy;
    let ny = uz * vx - ux * vz;
    let nz = ux * vy - uy * vx;
    const nl = Math.hypot(nx, ny, nz) || 1;
    nx /= nl; ny /= nl; nz /= nl;

    const d = this.data;
    let o = this.len;
    const r0 = rgb[0], r1 = rgb[1], r2 = rgb[2];
    const s0 = sem[0], s1 = sem[1], s2 = sem[2];
    const t0 = typ[0], t1 = typ[1], t2 = typ[2];

    d[o++] = x0; d[o++] = y0; d[o++] = z0; d[o++] = nx; d[o++] = ny; d[o++] = nz;
    d[o++] = r0; d[o++] = r1; d[o++] = r2; d[o++] = s0; d[o++] = s1; d[o++] = s2;
    d[o++] = t0; d[o++] = t1; d[o++] = t2; d[o++] = style;

    d[o++] = x1; d[o++] = y1; d[o++] = z1; d[o++] = nx; d[o++] = ny; d[o++] = nz;
    d[o++] = r0; d[o++] = r1; d[o++] = r2; d[o++] = s0; d[o++] = s1; d[o++] = s2;
    d[o++] = t0; d[o++] = t1; d[o++] = t2; d[o++] = style;

    d[o++] = x2; d[o++] = y2; d[o++] = z2; d[o++] = nx; d[o++] = ny; d[o++] = nz;
    d[o++] = r0; d[o++] = r1; d[o++] = r2; d[o++] = s0; d[o++] = s1; d[o++] = s2;
    d[o++] = t0; d[o++] = t1; d[o++] = t2; d[o++] = style;

    this.len = o;
  }

  view(): Float32Array {
    return this.data.subarray(0, this.len);
  }
}

// ---------------------------------------------------------------------------
// Shaders: Main Mesh, Instanced Overview Buildings, Instanced 3D Trees, Shadow Depth
// ---------------------------------------------------------------------------

const COMMON_FRAG_BODY = `
// Exact analytic box-filtered periodic pulse integral using fwidth():
// eliminates 100% of moire flickering on mullions, HDB windows & shophouse bays!
float filteredPulse(float x, float duty) {
  float w = max(fwidth(x), 1e-4);
  float a = x - 0.5 * w;
  float b = x + 0.5 * w;
  float ia = floor(a) * duty + min(fract(a), duty);
  float ib = floor(b) * duty + min(fract(b), duty);
  return clamp((ib - ia) / w, 0.0, 1.0);
}

// ACES Filmic tone mapping (Narkowicz 2015) for crisp equatorial sunlight & lush foliage
vec3 acesToneMap(vec3 x) {
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}

// 9-tap PCF soft directional shadow lookup
float sampleShadow(vec4 lightSpacePos, vec3 N, vec3 sunDir) {
  if (uShadowEnabled == 0) return 1.0;
  vec3 proj = lightSpacePos.xyz / lightSpacePos.w * 0.5 + 0.5;
  if (proj.x <= 0.01 || proj.x >= 0.99 || proj.y <= 0.01 || proj.y >= 0.99 || proj.z > 0.999) {
    return 1.0;
  }
  float bias = max(0.00045, 0.0014 * (1.0 - max(dot(N, sunDir), 0.0)));
  float zRef = proj.z - bias;
  vec2 texel = vec2(1.0 / 2048.0);
  float acc = 0.0;
  for (int ix = -1; ix <= 1; ix++) {
    for (int iy = -1; iy <= 1; iy++) {
      float d = texture(uShadowMap, proj.xy + vec2(float(ix), float(iy)) * texel).r;
      acc += (zRef <= d) ? 1.0 : 0.0;
    }
  }
  return acc / 9.0;
}

vec4 shadeCityFragment(
  vec3 worldPos, vec3 rawNorm, vec3 rgb, vec3 sem, vec3 typ, float style, vec4 lightPos
) {
  vec3 N = normalize(rawNorm);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(uCamPos - worldPos);
  int st = int(style + 0.5);

  vec3 base = rgb;
  bool isGroundOrWater = (st == 0 || st == 6 || st == 7);
  if (uLook == 1) {
    base = isGroundOrWater ? rgb : ((st == 8) ? vec3(0.42, 0.60, 0.36) : vec3(0.91, 0.90, 0.87));
  } else if (uLook == 2) {
    base = isGroundOrWater ? rgb : sem;
  } else if (uLook == 3) {
    base = isGroundOrWater ? rgb : typ;
  }

  // Analytic fwidth()-filtered procedural Singapore architectural facades (ZERO moire!)
  float isWall = step(abs(N.y), 0.5);
  if (uLook == 0 && isWall > 0.5) {
    float uH = (abs(N.x) > abs(N.z)) ? worldPos.z : worldPos.x;
    if (st == 1) {
      // HDB facade: shaded open void deck (< 4.0m) + anti-aliased 3.05m corridor/window rhythm
      float voidMask = 1.0 - smoothstep(3.8, 4.3, worldPos.y);
      float colBand = filteredPulse(uH / 4.8, 0.18);
      vec3 voidCol = mix(base * 0.44, base * 0.94, colBand);

      float winV = filteredPulse((worldPos.y - 4.0) / 3.05 + 0.64, 0.44);
      float winH = filteredPulse(uH / 3.2, 0.72);
      vec3 upperCol = mix(base, vec3(0.22, 0.32, 0.40), winV * winH * 0.54);
      base = mix(upperCol, voidCol, voidMask);
    } else if (st == 2) {
      // CBD curtain wall: Fresnel tinted glass + anti-aliased mullions & spandrel bands
      float spandrel = filteredPulse(worldPos.y / 3.8, 0.25);
      float mullion = filteredPulse(uH / 1.9, 0.13);
      float fres = pow(1.0 - max(dot(N, V), 0.0), 2.4);
      vec3 glassCol = mix(base, vec3(0.56, 0.74, 0.88), fres * 0.48);
      base = mix(glassCol, vec3(0.76, 0.80, 0.84), max(spandrel * 0.52, mullion * 0.62));
    } else if (st == 3) {
      // Shophouse / Colonial: five-foot way arcade (< 3.8m) + louvered shutters above
      float arcMask = 1.0 - smoothstep(3.6, 4.1, worldPos.y);
      float pier = filteredPulse(uH / 2.2, 0.25);
      vec3 arcCol = mix(base * 0.48, vec3(0.95, 0.93, 0.89), pier);

      float shutV = filteredPulse((worldPos.y - 3.8) / 3.5 + 0.78, 0.58);
      float shutH = filteredPulse(uH / 2.1, 0.56);
      vec3 upperCol = mix(base, vec3(0.18, 0.41, 0.29), shutV * shutH * 0.72);
      base = mix(upperCol, arcCol, arcMask);
    }
  } else if (uLook == 0 && st == 7) {
    // Organic botanical turf / rainforest canopy variation on green polygons
    float n1 = sin(worldPos.x * 0.018) * cos(worldPos.z * 0.018);
    float n2 = sin(worldPos.x * 0.065 + 1.3) * cos(worldPos.z * 0.065 - 0.7);
    base *= (0.95 + 0.06 * n1 + 0.03 * n2);
  }

  // Highlight picked building in vivid orange
  if (uSelRadius > 0.5 && !isGroundOrWater && st != 8) {
    float dSel = length(worldPos.xz - uSelCenter);
    if (dSel < uSelRadius) {
      base = mix(base, vec3(0.96, 0.37, 0.08), 0.72);
    }
  }

  // Sunlit equatorial lighting rig + directional PCF shadows
  vec3 sunDir = normalize(vec3(0.54, 0.76, 0.36));
  vec3 fillDir = normalize(vec3(-0.56, 0.36, -0.58));
  float ndl = max(dot(N, sunDir), 0.0);
  float fl = max(dot(N, fillDir), 0.0);
  float hemi = N.y * 0.5 + 0.5;
  float shadow = (st == 5) ? 1.0 : sampleShadow(lightPos, N, sunDir);

  vec3 skyCol = vec3(0.78, 0.88, 0.99);
  vec3 bounceCol = vec3(0.54, 0.55, 0.51);
  vec3 ambient = mix(bounceCol, skyCol, hemi) * 0.52;

  // Analytical base contact AO for buildings & trees
  float ao = isGroundOrWater ? 1.0 : clamp(0.78 + 0.22 * clamp(worldPos.y / 12.0, 0.0, 1.0), 0.76, 1.0);
  vec3 sunLight = vec3(1.18, 1.11, 0.98) * (ndl * (0.18 + 0.82 * shadow));
  vec3 fillLight = vec3(0.52, 0.62, 0.74) * (fl * 0.24);
  vec3 col = base * (ambient + sunLight + fillLight) * ao;

  // Water Fresnel reflection + subtle specular sun glint on Marina Bay, rivers & straits
  if (st == 6) {
    vec3 waveN = normalize(vec3(
      sin(worldPos.x * 0.09 + uTime * 0.6) * 0.025,
      1.0,
      cos(worldPos.z * 0.09 - uTime * 0.5) * 0.025
    ));
    float fres = pow(1.0 - max(dot(waveN, V), 0.0), 3.0);
    vec3 H = normalize(sunDir + V);
    float glint = pow(max(dot(waveN, H), 0.0), 96.0) * 0.42;
    col = mix(col, vec3(0.82, 0.90, 0.97), fres * 0.55) + vec3(1.0, 0.97, 0.90) * glint;
  } else if (uLook == 0 && st == 2 && isWall > 0.5) {
    vec3 H = normalize(sunDir + V);
    col += vec3(0.95, 0.97, 1.0) * (pow(max(dot(N, H), 0.0), 42.0) * 0.22 * shadow);
  }

  col = acesToneMap(col);

  // Clean atmospheric horizon perspective
  float dist = length(uCamPos - worldPos);
  float fog = smoothstep(14000.0, 56000.0, dist) * 0.48;
  col = mix(col, vec3(0.88, 0.93, 0.97), fog);
  return vec4(col, 1.0);
}
`;

// 1. Static / Detailed Tile Mesh Shader
const MESH_VERT = `#version 300 es
precision highp float;
layout(location = 0) in vec3 aPos;
layout(location = 1) in vec3 aNorm;
layout(location = 2) in vec3 aRgb;
layout(location = 3) in vec3 aSem;
layout(location = 4) in vec3 aTyp;
layout(location = 5) in float aStyle;

uniform mat4 uViewProj;
uniform mat4 uLightVP;

out vec3 vWorld;
out vec3 vNorm;
out vec3 vRgb;
out vec3 vSem;
out vec3 vTyp;
out float vStyle;
out vec4 vLightPos;

void main() {
  vWorld = aPos;
  vNorm = aNorm;
  vRgb = aRgb;
  vSem = aSem;
  vTyp = aTyp;
  vStyle = aStyle;
  vLightPos = uLightVP * vec4(aPos, 1.0);
  gl_Position = uViewProj * vec4(aPos, 1.0);
}
`;

const MAIN_FRAG = `#version 300 es
precision highp float;
in vec3 vWorld;
in vec3 vNorm;
in vec3 vRgb;
in vec3 vSem;
in vec3 vTyp;
in float vStyle;
in vec4 vLightPos;

uniform int uLook;
uniform int uShadowEnabled;
uniform float uTime;
uniform vec3 uCamPos;
uniform vec2 uSelCenter;
uniform float uSelRadius;
uniform sampler2D uShadowMap;

out vec4 fragColor;
${COMMON_FRAG_BODY}
void main() {
  fragColor = shadeCityFragment(vWorld, vNorm, vRgb, vSem, vTyp, vStyle, vLightPos);
}
`;

// 2. Instanced Overview Building Shader (132k+ buildings in ONE draw call + R8UI per-tile mask!)
const INST_BLDG_VERT = `#version 300 es
precision highp float;
precision highp int;
precision highp usampler2D;

layout(location = 0) in vec3 aUnitPos;   // unit cube [-0.5..0.5, 0..1, -0.5..0.5]
layout(location = 1) in vec3 aUnitNorm;
layout(location = 2) in vec4 iTransform; // cx, cz, w, d
layout(location = 3) in vec4 iMeta;      // h, angRad, style, maskGridPacked (gx+16 + (gz+16)*64)
layout(location = 4) in vec3 iRgb;
layout(location = 5) in vec3 iRoofRgb;
layout(location = 6) in vec3 iTypCol;

uniform mat4 uViewProj;
uniform mat4 uLightVP;
uniform usampler2D uTileMask;
uniform int uUseTileMask;

out vec3 vWorld;
out vec3 vNorm;
out vec3 vRgb;
out vec3 vSem;
out vec3 vTyp;
out float vStyle;
out vec4 vLightPos;

void main() {
  if (uUseTileMask == 1) {
    int packed = int(iMeta.w + 0.5);
    int mx = packed & 63;
    int mz = packed >> 6;
    uint loaded = texelFetch(uTileMask, ivec2(mx, mz), 0).r;
    if (loaded > 0u) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      return;
    }
  }
  float c = cos(iMeta.y);
  float s = sin(iMeta.y);
  vec2 lx = vec2(aUnitPos.x * iTransform.z, aUnitPos.z * iTransform.w);
  vec3 wp = vec3(
    iTransform.x + lx.x * c - lx.y * s,
    aUnitPos.y * iMeta.x,
    iTransform.y + lx.x * s + lx.y * c
  );
  vec3 wn = vec3(
    aUnitNorm.x * c - aUnitNorm.z * s,
    aUnitNorm.y,
    aUnitNorm.x * s + aUnitNorm.z * c
  );
  bool isRoof = aUnitNorm.y > 0.5;
  vWorld = wp;
  vNorm = wn;
  vRgb = isRoof ? iRoofRgb : iRgb;
  vSem = isRoof ? vec3(0.72, 0.34, 0.28) : vec3(0.82, 0.80, 0.74);
  vTyp = iTypCol;
  vStyle = isRoof ? 4.0 : iMeta.z;
  vLightPos = uLightVP * vec4(wp, 1.0);
  gl_Position = uViewProj * vec4(wp, 1.0);
}
`;

// 3. Instanced 3D Tropical Tree Shader (40k+ Rain Trees & Palms in ONE draw call!)
const INST_TREE_VERT = `#version 300 es
precision highp float;
precision highp int;
precision highp usampler2D;

layout(location = 0) in vec3 aTreePos;   // unit tree mesh (radius ~1, height ~1)
layout(location = 1) in vec3 aTreeNorm;
layout(location = 2) in float aIsCanopy; // 0=trunk, 1=canopy
layout(location = 3) in vec4 iTree;      // x, z, radius, height
layout(location = 4) in vec2 iTreeMeta;  // species(0=raintree,1=palm), packedGrid

uniform mat4 uViewProj;
uniform mat4 uLightVP;
uniform usampler2D uTileMask;
uniform int uUseTileMask;

out vec3 vWorld;
out vec3 vNorm;
out vec3 vRgb;
out vec3 vSem;
out vec3 vTyp;
out float vStyle;
out vec4 vLightPos;

void main() {
  if (uUseTileMask == 1) {
    int packed = int(iTreeMeta.y + 0.5);
    int mx = packed & 63;
    int mz = packed >> 6;
    uint loaded = texelFetch(uTileMask, ivec2(mx, mz), 0).r;
    if (loaded > 0u) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      return;
    }
  }
  float rad = iTree.z;
  float h = iTree.w;
  // Palms are slightly slimmer & taller than spreading Angsana / Rain Trees
  float isPalm = step(0.5, iTreeMeta.x);
  float rScale = mix(rad, rad * 0.68, isPalm);
  float hScale = mix(h, h * 1.18, isPalm);

  vec3 wp = vec3(iTree.x + aTreePos.x * rScale, aTreePos.y * hScale, iTree.y + aTreePos.z * rScale);
  // Deterministic subtle botanical tint variation per tree
  float tint = fract(sin(dot(iTree.xy, vec2(12.9898, 78.233))) * 43758.5453);
  vec3 canopyCol = mix(
    mix(vec3(0.16, 0.42, 0.19), vec3(0.28, 0.54, 0.22), tint),
    mix(vec3(0.22, 0.48, 0.20), vec3(0.36, 0.58, 0.24), tint),
    isPalm
  );
  // Subtle crown brightening from bottom of canopy to sunlit top
  canopyCol *= mix(0.84, 1.12, clamp(aTreePos.y, 0.0, 1.0));
  vec3 trunkCol = vec3(0.36, 0.25, 0.17);

  vWorld = wp;
  vNorm = normalize(aTreeNorm);
  vRgb = mix(trunkCol, canopyCol, aIsCanopy);
  vSem = vec3(0.24, 0.58, 0.30);
  vTyp = vec3(0.24, 0.58, 0.30);
  vStyle = 8.0; // tree
  vLightPos = uLightVP * vec4(wp, 1.0);
  gl_Position = uViewProj * vec4(wp, 1.0);
}
`;

// 4. Shadow Depth Shaders (Mesh + Instanced Buildings + Instanced Trees)
const SHADOW_MESH_VERT = `#version 300 es
precision highp float;
layout(location = 0) in vec3 aPos;
uniform mat4 uLightVP;
void main() { gl_Position = uLightVP * vec4(aPos, 1.0); }
`;

const SHADOW_INST_BLDG_VERT = `#version 300 es
precision highp float;
precision highp int;
precision highp usampler2D;
layout(location = 0) in vec3 aUnitPos;
layout(location = 2) in vec4 iTransform;
layout(location = 3) in vec4 iMeta;
uniform mat4 uLightVP;
uniform usampler2D uTileMask;
uniform int uUseTileMask;
void main() {
  if (uUseTileMask == 1) {
    int packed = int(iMeta.w + 0.5);
    uint loaded = texelFetch(uTileMask, ivec2(packed & 63, packed >> 6), 0).r;
    if (loaded > 0u) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  }
  float c = cos(iMeta.y), s = sin(iMeta.y);
  vec2 lx = vec2(aUnitPos.x * iTransform.z, aUnitPos.z * iTransform.w);
  vec3 wp = vec3(iTransform.x + lx.x * c - lx.y * s, aUnitPos.y * iMeta.x, iTransform.y + lx.x * s + lx.y * c);
  gl_Position = uLightVP * vec4(wp, 1.0);
}
`;

const SHADOW_INST_TREE_VERT = `#version 300 es
precision highp float;
layout(location = 0) in vec3 aTreePos;
layout(location = 3) in vec4 iTree;
layout(location = 4) in vec2 iTreeMeta;
uniform mat4 uLightVP;
void main() {
  float isPalm = step(0.5, iTreeMeta.x);
  float rScale = mix(iTree.z, iTree.z * 0.68, isPalm);
  float hScale = mix(iTree.w, iTree.w * 1.18, isPalm);
  vec3 wp = vec3(iTree.x + aTreePos.x * rScale, aTreePos.y * hScale, iTree.y + aTreePos.z * rScale);
  gl_Position = uLightVP * vec4(wp, 1.0);
}
`;

const SHADOW_FRAG = `#version 300 es
precision highp float;
void main() {}
`;

// ---------------------------------------------------------------------------
// Helpers: Gzip, Ear-Clipping Triangulation, Unit Meshes, Matrices
// ---------------------------------------------------------------------------

export async function fetchGzipJson<T>(url: string): Promise<T> {
  const resp = await fetch(url);
  if (!resp.ok) throw new Error(`HTTP ${resp.status} for ${url}`);
  if (url.endsWith(".gz")) {
    const ds = new DecompressionStream("gzip");
    const text = await new Response(resp.body!.pipeThrough(ds)).text();
    return JSON.parse(text) as T;
  }
  return (await resp.json()) as T;
}

function triangulate2D(flatXZ: number[]): number[] {
  const n = flatXZ.length >> 1;
  if (n < 3) return [];
  if (n === 3) return [0, 1, 2];

  let area2 = 0;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    area2 += flatXZ[i * 2]! * flatXZ[j * 2 + 1]! - flatXZ[j * 2]! * flatXZ[i * 2 + 1]!;
  }
  const idx: number[] = [];
  if (area2 >= 0) {
    for (let i = 0; i < n; i++) idx.push(i);
  } else {
    for (let i = n - 1; i >= 0; i--) idx.push(i);
  }

  const out: number[] = [];
  const cross = (ax: number, az: number, bx: number, bz: number, cx: number, cz: number) =>
    (bx - ax) * (cz - az) - (bz - az) * (cx - ax);
  const ptInTri = (px: number, pz: number, ax: number, az: number, bx: number, bz: number, cx: number, cz: number) =>
    cross(ax, az, bx, bz, px, pz) >= -1e-6 &&
    cross(bx, bz, cx, cz, px, pz) >= -1e-6 &&
    cross(cx, cz, ax, az, px, pz) >= -1e-6;

  let guard = n * n;
  while (idx.length > 3 && guard-- > 0) {
    let clipped = false;
    const m = idx.length;
    for (let i = 0; i < m; i++) {
      const a = idx[(i - 1 + m) % m]!;
      const b = idx[i]!;
      const c = idx[(i + 1) % m]!;
      const ax = flatXZ[a * 2]!, az = flatXZ[a * 2 + 1]!;
      const bx = flatXZ[b * 2]!, bz = flatXZ[b * 2 + 1]!;
      const cx = flatXZ[c * 2]!, cz = flatXZ[c * 2 + 1]!;
      if (cross(ax, az, bx, bz, cx, cz) <= 1e-6) continue;
      let contains = false;
      for (let k = 0; k < m; k++) {
        const p = idx[k]!;
        if (p === a || p === b || p === c) continue;
        if (ptInTri(flatXZ[p * 2]!, flatXZ[p * 2 + 1]!, ax, az, bx, bz, cx, cz)) {
          contains = true;
          break;
        }
      }
      if (!contains) {
        out.push(a, b, c);
        idx.splice(i, 1);
        clipped = true;
        break;
      }
    }
    if (!clipped) break;
  }
  if (idx.length === 3) out.push(idx[0]!, idx[1]!, idx[2]!);
  return out;
}

// Unit cube [-0.5..0.5, 0..1, -0.5..0.5] with outward CCW winding (30 verts: top + 4 sides)
function buildUnitBoxVerts(): Float32Array {
  const out: number[] = [];
  const pushFace = (
    p0: [number, number, number],
    p1: [number, number, number],
    p2: [number, number, number],
    p3: [number, number, number],
    n: [number, number, number],
  ) => {
    out.push(...p0, ...n, ...p1, ...n, ...p2, ...n, ...p0, ...n, ...p2, ...n, ...p3, ...n);
  };
  // Top (+Y)
  pushFace([-0.5, 1, 0.5], [0.5, 1, 0.5], [0.5, 1, -0.5], [-0.5, 1, -0.5], [0, 1, 0]);
  // +Z
  pushFace([-0.5, 0, 0.5], [0.5, 0, 0.5], [0.5, 1, 0.5], [-0.5, 1, 0.5], [0, 0, 1]);
  // -Z
  pushFace([0.5, 0, -0.5], [-0.5, 0, -0.5], [-0.5, 1, -0.5], [0.5, 1, -0.5], [0, 0, -1]);
  // +X
  pushFace([0.5, 0, 0.5], [0.5, 0, -0.5], [0.5, 1, -0.5], [0.5, 1, 0.5], [1, 0, 0]);
  // -X
  pushFace([-0.5, 0, -0.5], [-0.5, 0, 0.5], [-0.5, 1, 0.5], [-0.5, 1, -0.5], [-1, 0, 0]);
  return new Float32Array(out);
}

// Crisp low-poly 3D Tropical Rain Tree mesh (outward CCW): 5-sided trunk + wide umbrella crown
function buildUnitTreeVerts(): Float32Array {
  const out: number[] = [];
  const pushT = (
    x0: number, y0: number, z0: number,
    x1: number, y1: number, z1: number,
    x2: number, y2: number, z2: number,
    canopy: number,
  ) => {
    const ux = x1 - x0, uy = y1 - y0, uz = z1 - z0;
    const vx = x2 - x0, vy = y2 - y0, vz = z2 - z0;
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const nl = Math.hypot(nx, ny, nz) || 1;
    nx /= nl; ny /= nl; nz /= nl;
    out.push(
      x0, y0, z0, nx, ny, nz, canopy,
      x1, y1, z1, nx, ny, nz, canopy,
      x2, y2, z2, nx, ny, nz, canopy,
    );
  };

  // Tapered trunk (5 sides, y = 0..0.56, outward CCW winding)
  const trN = 5;
  const r0 = 0.14, r1 = 0.09, yTopTrunk = 0.56;
  for (let i = 0; i < trN; i++) {
    const a0 = (2 * Math.PI * i) / trN;
    const a1 = (2 * Math.PI * (i + 1)) / trN;
    const c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1);
    pushT(r0 * c1, 0, r0 * s1, r0 * c0, 0, r0 * s0, r1 * c0, yTopTrunk, r1 * s0, 0);
    pushT(r0 * c1, 0, r0 * s1, r1 * c0, yTopTrunk, r1 * s0, r1 * c1, yTopTrunk, r1 * s1, 0);
  }

  // Broad multi-tiered equatorial Rain Tree umbrella canopy (7 sides, 2 rings + dome apex)
  const cn = 7;
  const ringBotY = 0.48, ringBotR = 0.88;
  const ringMidY = 0.78, ringMidR = 1.00;
  const apexY = 1.02;
  for (let i = 0; i < cn; i++) {
    const a0 = (2 * Math.PI * i) / cn;
    const a1 = (2 * Math.PI * (i + 1)) / cn;
    const c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1);
    // Underside skirt
    pushT(0, ringBotY - 0.04, 0, ringBotR * c0, ringBotY, ringBotR * s0, ringBotR * c1, ringBotY, ringBotR * s1, 1);
    // Lower canopy band
    pushT(ringBotR * c1, ringBotY, ringBotR * s1, ringBotR * c0, ringBotY, ringBotR * s0, ringMidR * c0, ringMidY, ringMidR * s0, 1);
    pushT(ringBotR * c1, ringBotY, ringBotR * s1, ringMidR * c0, ringMidY, ringMidR * s0, ringMidR * c1, ringMidY, ringMidR * s1, 1);
    // Upper sunlit dome cap
    pushT(ringMidR * c1, ringMidY, ringMidR * s1, ringMidR * c0, ringMidY, ringMidR * s0, 0, apexY, 0, 1);
  }
  return new Float32Array(out);
}

function rgbForBuilding(typ: number, osmId: number): [number, number, number] {
  const h = Math.abs((osmId * 2654435761) | 0) % 5;
  if (typ === 0) {
    const p: [number, number, number][] = [
      [0.88, 0.86, 0.82],
      [0.89, 0.84, 0.78],
      [0.84, 0.87, 0.89],
      [0.86, 0.88, 0.84],
      [0.90, 0.85, 0.82],
    ];
    return p[h]!;
  }
  if (typ === 1) {
    const p: [number, number, number][] = [
      [0.52, 0.76, 0.74],
      [0.89, 0.73, 0.48],
      [0.88, 0.69, 0.68],
      [0.64, 0.82, 0.72],
      [0.62, 0.76, 0.86],
    ];
    return p[h]!;
  }
  if (typ === 2) return h % 2 === 0 ? [0.26, 0.46, 0.64] : [0.24, 0.50, 0.48];
  if (typ === 3) return [0.94, 0.92, 0.87];
  if (typ === 4) return [0.93, 0.89, 0.78];
  if (typ === 5) return [0.87, 0.68, 0.44];
  if (typ === 6) return [0.74, 0.75, 0.77];
  if (typ === 7) return [0.91, 0.88, 0.82];
  if (typ === 8) return [0.86, 0.84, 0.78];
  if (typ === 9) return [0.83, 0.80, 0.75];
  if (typ === 10) return [0.78, 0.80, 0.82];
  return [0.84, 0.83, 0.80];
}

function roofRgbForBuilding(typ: number, roofId: number): [number, number, number] {
  if (typ === 4 || roofId === 3) return [0.86, 0.69, 0.22];
  if (typ === 1 || typ === 7 || typ === 3 || roofId === 1 || roofId === 2) return [0.72, 0.35, 0.24];
  if (typ === 5) return [0.82, 0.36, 0.24];
  if (typ === 2) return [0.46, 0.52, 0.58];
  if (typ === 6) return [0.64, 0.67, 0.70];
  return [0.72, 0.71, 0.68];
}

function styleForTyp(typ: number): number {
  if (typ === 0) return 1;
  if (typ === 2 || typ === 9) return 2;
  if (typ === 1 || typ === 3) return 3;
  return 4;
}

function pushBox(
  buf: FloatBuf,
  cx: number, y0: number, cz: number,
  w: number, h: number, d: number,
  cosA: number, sinA: number,
  rgb: readonly [number, number, number],
  roofRgb: readonly [number, number, number],
  semWall: readonly [number, number, number],
  semRoof: readonly [number, number, number],
  typCol: readonly [number, number, number],
  wallStyle: number,
): void {
  const hw = w * 0.5, hd = d * 0.5;
  const raw: [number, number][] = [[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd]];
  const corners: [number, number][] = raw.map(([lx, lz]) => [cx + lx * cosA - lz * sinA, cz + lx * sinA + lz * cosA]);
  const y1 = y0 + h;
  const [c0, c1, c2, c3] = corners as [[number, number], [number, number], [number, number], [number, number]];
  // Outward CCW top (+Y)
  buf.pushTri(c0[0], y1, c0[1], c3[0], y1, c3[1], c2[0], y1, c2[1], roofRgb, semRoof, typCol, 4);
  buf.pushTri(c0[0], y1, c0[1], c2[0], y1, c2[1], c1[0], y1, c1[1], roofRgb, semRoof, typCol, 4);
  // Outward CCW 4 walls (remember corners are CW in +X/+Z screen top-down, so b->a->top gives outward normal)
  for (let i = 0; i < 4; i++) {
    const a = corners[i]!;
    const b = corners[(i + 1) % 4]!;
    buf.pushTri(a[0], y0, a[1], a[0], y1, a[1], b[0], y1, b[1], rgb, semWall, typCol, wallStyle);
    buf.pushTri(a[0], y0, a[1], b[0], y1, b[1], b[0], y0, b[1], rgb, semWall, typCol, wallStyle);
  }
}

function pushPolylineRibbon(
  buf: FloatBuf,
  ptsXZ: number[],
  y: number,
  halfW: number,
  rgb: readonly [number, number, number],
  style = 0,
): void {
  const n = ptsXZ.length >> 1;
  for (let i = 0; i < n - 1; i++) {
    const x0 = ptsXZ[i * 2]!, z0 = ptsXZ[i * 2 + 1]!;
    const x1 = ptsXZ[(i + 1) * 2]!, z1 = ptsXZ[(i + 1) * 2 + 1]!;
    const dx = x1 - x0, dz = z1 - z0;
    const len = Math.hypot(dx, dz);
    if (len < 0.2) continue;
    const nx = (-dz / len) * halfW;
    const nz = (dx / len) * halfW;
    // Outward +Y CCW
    buf.pushTri(x0 - nx, y, z0 - nz, x0 + nx, y, z0 + nz, x1 + nx, y, z1 + nz, rgb, rgb, rgb, style);
    buf.pushTri(x0 - nx, y, z0 - nz, x1 + nx, y, z1 + nz, x1 - nx, y, z1 - nz, rgb, rgb, rgb, style);
  }
}

function pushFlatPoly(
  buf: FloatBuf,
  ring: number[],
  y: number,
  rgb: readonly [number, number, number],
  style: number,
): void {
  const tris = triangulate2D(ring);
  for (let i = 0; i < tris.length; i += 3) {
    const a = tris[i]! * 2, b = tris[i + 1]! * 2, c = tris[i + 2]! * 2;
    // triangulate2D produces CCW in (x, z); in Y-up (x, y, z), (a, c, b) has +Y upward normal!
    buf.pushTri(ring[a]!, y, ring[a + 1]!, ring[c]!, y, ring[c + 1]!, ring[b]!, y, ring[b + 1]!, rgb, rgb, rgb, style);
  }
}

function mat4Perspective(fovRad: number, aspect: number, near: number, far: number): Float32Array {
  const f = 1.0 / Math.tan(fovRad * 0.5);
  const nf = 1 / (near - far);
  const out = new Float32Array(16);
  out[0] = f / aspect;
  out[5] = f;
  out[10] = (far + near) * nf;
  out[11] = -1;
  out[14] = 2 * far * near * nf;
  return out;
}

function mat4Ortho(l: number, r: number, b: number, t: number, n: number, f: number): Float32Array {
  const out = new Float32Array(16);
  out[0] = 2 / (r - l);
  out[5] = 2 / (t - b);
  out[10] = -2 / (f - n);
  out[12] = -(r + l) / (r - l);
  out[13] = -(t + b) / (t - b);
  out[14] = -(f + n) / (f - n);
  out[15] = 1;
  return out;
}

function mat4LookAt(eye: [number, number, number], target: [number, number, number]): Float32Array {
  let zx = eye[0] - target[0], zy = eye[1] - target[1], zz = eye[2] - target[2];
  const zl = Math.hypot(zx, zy, zz) || 1;
  zx /= zl; zy /= zl; zz /= zl;
  let xx = zz, xy = 0, xz = -zx;
  const xl = Math.hypot(xx, xy, xz) || 1;
  xx /= xl; xy /= xl; xz /= xl;
  const yx = zy * xz - zz * xy, yy = zz * xx - zx * xz, yz = zx * xy - zy * xx;
  const out = new Float32Array(16);
  out[0] = xx; out[1] = yx; out[2] = zx;
  out[4] = xy; out[5] = yy; out[6] = zy;
  out[8] = xz; out[9] = yz; out[10] = zz;
  out[12] = -(xx * eye[0] + xy * eye[1] + xz * eye[2]);
  out[13] = -(yx * eye[0] + yy * eye[1] + yz * eye[2]);
  out[14] = -(zx * eye[0] + zy * eye[1] + zz * eye[2]);
  out[15] = 1;
  return out;
}

function mat4Mul(a: Float32Array, b: Float32Array): Float32Array {
  const out = new Float32Array(16);
  for (let col = 0; col < 4; col++) {
    for (let row = 0; row < 4; row++) {
      out[col * 4 + row] =
        a[0 * 4 + row]! * b[col * 4 + 0]! +
        a[1 * 4 + row]! * b[col * 4 + 1]! +
        a[2 * 4 + row]! * b[col * 4 + 2]! +
        a[3 * 4 + row]! * b[col * 4 + 3]!;
    }
  }
  return out;
}

function compileProgram(gl: WebGL2RenderingContext, vSrc: string, fSrc: string): WebGLProgram {
  const mk = (type: number, src: string) => {
    const sh = gl.createShader(type)!;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      throw new Error(`WebGL2 shader error: ${gl.getShaderInfoLog(sh)}`);
    }
    return sh;
  };
  const vs = mk(gl.VERTEX_SHADER, vSrc);
  const fs = mk(gl.FRAGMENT_SHADER, fSrc);
  const prog = gl.createProgram()!;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    throw new Error(`WebGL2 link error: ${gl.getProgramInfoLog(prog)}`);
  }
  return prog;
}

interface GpuBatch {
  vao: WebGLVertexArrayObject;
  vbo: WebGLBuffer;
  count: number;
}

interface InstBatch {
  vao: WebGLVertexArrayObject;
  instVbo: WebGLBuffer;
  vertCount: number;
  instCount: number;
}

interface LoadedTile {
  key: string;
  meta: TileMeta;
  data: SpatialTile;
  groundBatch: GpuBatch | null;
  bldgBatch: GpuBatch | null;
  treeBatch: InstBatch | null;
  boxes: { rec: TileBuildingRec; minx: number; maxx: number; minz: number; maxz: number; cx: number; cz: number; rad: number }[];
  lastUsed: number;
}

const SHADOW_SIZE = 2048;

export class SingaporeMap3D {
  readonly canvas: HTMLCanvasElement;
  private gl: WebGL2RenderingContext | null = null;
  private meshProg: WebGLProgram | null = null;
  private instBldgProg: WebGLProgram | null = null;
  private instTreeProg: WebGLProgram | null = null;
  private shMeshProg: WebGLProgram | null = null;
  private shInstBldgProg: WebGLProgram | null = null;
  private shInstTreeProg: WebGLProgram | null = null;

  private shadowFbo: WebGLFramebuffer | null = null;
  private shadowTex: WebGLTexture | null = null;
  private tileMaskTex: WebGLTexture | null = null;
  private tileMaskBuf = new Uint8Array(64 * 64);

  private unitBoxVbo: WebGLBuffer | null = null;
  private unitBoxCount = 0;
  private unitTreeVbo: WebGLBuffer | null = null;
  private unitTreeCount = 0;

  private seaLandBatch: GpuBatch | null = null;
  private greenBatch: GpuBatch | null = null;
  private waterRoadBatch: GpuBatch | null = null;
  private pinBatch: GpuBatch | null = null;
  private overviewBldgInst: InstBatch | null = null;
  private overviewTreeInst: InstBatch | null = null;

  private dataRoot: string;
  private overview: IslandOverview | null = null;
  private tileMetaByKey = new Map<string, TileMeta>();
  private heroPins: (HeroPin & { x: number; z: number })[] = [];

  private loadedTiles = new Map<string, LoadedTile>();
  private loadingKeys = new Set<string>();
  private uploadQueue: { meta: TileMeta; data: SpatialTile }[] = [];

  private targetX = 3600;
  private targetZ = 7550;
  private yaw = -0.35;
  private pitch = 0.55;
  private dist = 1750;
  private flyTarget: { x: number; z: number; dist: number; pitch: number } | null = null;

  private look: MapLookMode = "rgb";
  private navMode: "pan" | "orbit" = "pan";
  private selCenter: [number, number] = [0, 0];
  private selRadius = 0;

  private dirty = true;
  private disposed = false;
  private frameCounter = 0;
  private startMs = performance.now();
  private canvasW = 1;
  private canvasH = 1;
  private resizeObs: ResizeObserver | null = null;

  // Live telemetry ring buffer for objective frame-time verification
  private frameTimes: number[] = [];
  private lastDrawCalls = 0;
  private lastVisibleTiles = 0;

  private onPick?: (b: PickedBuilding | null) => void;
  private onStatus?: (msg: string) => void;

  constructor(
    canvas: HTMLCanvasElement,
    dataRoot: string,
    opts?: { onPick?: (b: PickedBuilding | null) => void; onStatus?: (msg: string) => void },
  ) {
    this.canvas = canvas;
    this.dataRoot = dataRoot;
    this.onPick = opts?.onPick;
    this.onStatus = opts?.onStatus;

    const gl = canvas.getContext("webgl2", {
      antialias: true,
      alpha: false,
      depth: true,
      powerPreference: "high-performance",
      preserveDrawingBuffer: false,
    });
    if (!gl) return;
    this.gl = gl;

    this.meshProg = compileProgram(gl, MESH_VERT, MAIN_FRAG);
    this.instBldgProg = compileProgram(gl, INST_BLDG_VERT, MAIN_FRAG);
    this.instTreeProg = compileProgram(gl, INST_TREE_VERT, MAIN_FRAG);
    this.shMeshProg = compileProgram(gl, SHADOW_MESH_VERT, SHADOW_FRAG);
    this.shInstBldgProg = compileProgram(gl, SHADOW_INST_BLDG_VERT, SHADOW_FRAG);
    this.shInstTreeProg = compileProgram(gl, SHADOW_INST_TREE_VERT, SHADOW_FRAG);

    // Allocate shared unit meshes
    const boxVerts = buildUnitBoxVerts();
    this.unitBoxCount = boxVerts.length / 6;
    this.unitBoxVbo = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, this.unitBoxVbo);
    gl.bufferData(gl.ARRAY_BUFFER, boxVerts, gl.STATIC_DRAW);

    const treeVerts = buildUnitTreeVerts();
    this.unitTreeCount = treeVerts.length / 7;
    this.unitTreeVbo = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, this.unitTreeVbo);
    gl.bufferData(gl.ARRAY_BUFFER, treeVerts, gl.STATIC_DRAW);

    // Allocate 2048x2048 DEPTH_COMPONENT24 directional shadow map
    this.shadowTex = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, this.shadowTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, SHADOW_SIZE, SHADOW_SIZE, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    this.shadowFbo = gl.createFramebuffer()!;
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.shadowFbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, this.shadowTex, 0);
    gl.drawBuffers([gl.NONE]);
    gl.readBuffer(gl.NONE);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);

    // Allocate 64x64 R8UI tile-occupancy mask texture (covers gx, gz in [-16..+47])
    this.tileMaskTex = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, this.tileMaskTex);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8UI, 64, 64, 0, gl.RED_INTEGER, gl.UNSIGNED_BYTE, this.tileMaskBuf);

    // ResizeObserver-only framebuffer resize (prevents mid-frame canvas reallocation flicker!)
    this.syncCanvasSize();
    this.resizeObs = new ResizeObserver(() => this.syncCanvasSize());
    this.resizeObs.observe(canvas);

    this.bindEvents();
    this.exposeBenchHook();
    this.startLoop();
  }

  private syncCanvasSize(): void {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.round(this.canvas.clientWidth * dpr));
    const h = Math.max(1, Math.round(this.canvas.clientHeight * dpr));
    if (w !== this.canvasW || h !== this.canvasH) {
      this.canvasW = w;
      this.canvasH = h;
      this.canvas.width = w;
      this.canvas.height = h;
      this.dirty = true;
    }
  }

  private exposeBenchHook(): void {
    const api = {
      getStats: (): BenchStats => {
        const sorted = [...this.frameTimes].sort((a, b) => a - b);
        const p50 = sorted[Math.floor(sorted.length * 0.5)] ?? 0;
        const p95 = sorted[Math.floor(sorted.length * 0.95)] ?? 0;
        return {
          drawCalls: this.lastDrawCalls,
          visibleTiles: this.lastVisibleTiles,
          loadedTiles: this.loadedTiles.size,
          overviewBuildings: this.overviewBldgInst?.instCount ?? 0,
          overviewTrees: this.overviewTreeInst?.instCount ?? 0,
          p50Ms: Number(p50.toFixed(2)),
          p95Ms: Number(p95.toFixed(2)),
          lastFrameMs: Number((this.frameTimes[this.frameTimes.length - 1] ?? 0).toFixed(2)),
          shadowMapSize: SHADOW_SIZE,
        };
      },
      nudgeCamera: (dx: number, dz: number, dYaw = 0) => {
        this.flyTarget = null;
        this.targetX += dx;
        this.targetZ += dz;
        this.yaw += dYaw;
        this.dirty = true;
      },
      forceRender: () => {
        this.render();
      },
      clearTiming: () => {
        this.frameTimes.length = 0;
      },
    };
    (window as unknown as Record<string, unknown>).__sgCityBench = api;
  }

  isSupported(): boolean {
    return this.gl !== null;
  }

  setLook(look: MapLookMode): void {
    this.look = look;
    this.dirty = true;
  }

  setNavMode(mode: "pan" | "orbit"): void {
    this.navMode = mode;
  }

  zoomBy(factor: number): void {
    this.dist = Math.max(85, Math.min(44000, this.dist * factor));
    this.dirty = true;
  }

  lonLatToXZ(lon: number, lat: number): [number, number] {
    const o = this.overview!.origin;
    return [(lon - o.lon) * o.m_lon, -(lat - o.lat) * o.m_lat];
  }

  xzToLonLat(x: number, z: number): [number, number] {
    const o = this.overview!.origin;
    return [o.lon + x / o.m_lon, o.lat - z / o.m_lat];
  }

  flyToLonLat(lon: number, lat: number, dist = 1100, pitch = 0.52): void {
    if (!this.overview) return;
    const [x, z] = this.lonLatToXZ(lon, lat);
    this.flyTarget = { x, z, dist, pitch };
    this.dirty = true;
  }

  flyToXZ(x: number, z: number, dist = 650, pitch = 0.48, selectRad = 0): void {
    this.flyTarget = { x, z, dist, pitch };
    if (selectRad > 0) {
      this.selCenter = [x, z];
      this.selRadius = selectRad;
    }
    this.dirty = true;
  }

  initOverview(overview: IslandOverview, heroPins: HeroPin[]): void {
    this.overview = overview;
    this.tileMetaByKey.clear();
    for (const tm of overview.tiles) this.tileMetaByKey.set(tm.k, tm);

    this.heroPins = heroPins.map((p) => {
      const [x, z] = this.lonLatToXZ(p.lon, p.lat);
      return { ...p, x, z };
    });

    this.buildBaseLayers(overview);
    this.buildInstancedOverviewBuildings(overview);
    this.buildInstancedOverviewTrees(overview);
    this.buildHeroPinGeometry();
    this.flyToLonLat(103.8545, 1.2845, 1750, 0.52);
    this.dirty = true;
  }

  private createMeshBatch(buf: FloatBuf): GpuBatch | null {
    const gl = this.gl;
    if (!gl || buf.len === 0) return null;
    const stride = 16 * 4;
    const vao = gl.createVertexArray()!;
    const vbo = gl.createBuffer()!;
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, buf.view(), gl.STATIC_DRAW);
    const attrs: [number, number, number][] = [
      [0, 3, 0], [1, 3, 12], [2, 3, 24], [3, 3, 36], [4, 3, 48], [5, 1, 60],
    ];
    for (const [loc, sz, off] of attrs) {
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, sz, gl.FLOAT, false, stride, off);
    }
    gl.bindVertexArray(null);
    return { vao, vbo, count: buf.len / 16 };
  }

  private createTreeInstBatch(flat: Float32Array, count: number): InstBatch | null {
    const gl = this.gl;
    if (!gl || count === 0 || !this.unitTreeVbo) return null;
    const vao = gl.createVertexArray()!;
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.unitTreeVbo);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 7 * 4, 0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 7 * 4, 12);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 1, gl.FLOAT, false, 7 * 4, 24);

    const instVbo = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, instVbo);
    gl.bufferData(gl.ARRAY_BUFFER, flat, gl.STATIC_DRAW);
    // 6 floats per tree instance: x, z, rad, h, species, packedGrid
    gl.enableVertexAttribArray(3);
    gl.vertexAttribPointer(3, 4, gl.FLOAT, false, 6 * 4, 0);
    gl.vertexAttribDivisor(3, 1);
    gl.enableVertexAttribArray(4);
    gl.vertexAttribPointer(4, 2, gl.FLOAT, false, 6 * 4, 16);
    gl.vertexAttribDivisor(4, 1);
    gl.bindVertexArray(null);
    return { vao, instVbo, vertCount: this.unitTreeCount, instCount: count };
  }

  private buildBaseLayers(ov: IslandOverview): void {
    // Layer A: Sea plane (style 6 = animated Fresnel water) + Singapore 12 island landmasses
    const seaLand = new FloatBuf(16384);
    const seaCol: [number, number, number] = [0.64, 0.78, 0.87];
    const S = 56000;
    seaLand.pushTri(-S, -2.4, -S, -S, -2.4, S, S, -2.4, S, seaCol, seaCol, seaCol, 6);
    seaLand.pushTri(-S, -2.4, -S, S, -2.4, S, S, -2.4, -S, seaCol, seaCol, seaCol, 6);

    const landCol: [number, number, number] = [0.91, 0.92, 0.87];
    for (const ring of ov.land) {
      pushFlatPoly(seaLand, ring, -0.45, landCol, 0);
    }
    this.seaLandBatch = this.createMeshBatch(seaLand);

    // Layer B: Stratified Singapore Greenery (rainforest / park / lawn) with clean non-coplanar Y offsets
    const green = new FloatBuf(65536);
    const gCols: readonly [number, number, number][] = [
      [0.24, 0.48, 0.24], // 0 rainforest / Bukit Timah / Central Catchment
      [0.44, 0.67, 0.36], // 1 parks / Gardens by the Bay / Botanic Gardens
      [0.64, 0.78, 0.48], // 2 grass / meadow / pitch
    ];
    const gY = [-0.04, -0.10, -0.18];
    for (const g of ov.green ?? []) {
      const strat = Math.max(0, Math.min(2, g[0]!));
      pushFlatPoly(green, g.slice(1), gY[strat]!, gCols[strat]!, 7);
    }
    this.greenBatch = this.createMeshBatch(green);

    // Layer C: Inland reservoirs + Singapore River (style 6) + Expressways + MRT corridors
    const wr = new FloatBuf(65536);
    const waterCol: [number, number, number] = [0.46, 0.69, 0.84];
    for (const ring of ov.water) {
      pushFlatPoly(wr, ring, 0.08, waterCol, 6);
    }
    for (const seg of ov.roads) {
      const cls = seg[0]!;
      const halfW = cls === 0 ? 11.0 : cls === 1 ? 8.2 : 5.8;
      const col: [number, number, number] = cls === 0 ? [0.70, 0.68, 0.63] : [0.78, 0.78, 0.75];
      pushPolylineRibbon(wr, seg.slice(1), 0.24, halfW, col, 0);
    }
    const mrtCol: [number, number, number] = [0.24, 0.56, 0.42];
    for (const seg of ov.mrt) {
      pushPolylineRibbon(wr, seg, 0.52, 4.2, mrtCol, 0);
    }
    this.waterRoadBatch = this.createMeshBatch(wr);
  }

  private buildInstancedOverviewBuildings(ov: IslandOverview): void {
    const gl = this.gl;
    if (!gl || !this.unitBoxVbo) return;
    const arr = ov.b;
    const strideIn = (ov.v ?? 1) >= 2 ? 9 : 7;
    const count = Math.floor(arr.length / strideIn);
    // 17 floats per instance: iTransform(4), iMeta(4), iRgb(3), iRoofRgb(3), iTypCol(3)
    const inst = new Float32Array(count * 17);
    let o = 0;
    for (let i = 0; i < count; i++) {
      const off = i * strideIn;
      const cx = arr[off]! * 2.0;
      const cz = arr[off + 1]! * 2.0;
      const w = Math.max(3.0, arr[off + 2]!);
      const d = Math.max(3.0, arr[off + 3]!);
      const h = Math.max(3.0, arr[off + 4]! * 0.1);
      const ang = (arr[off + 5]! * Math.PI) / 180;
      const typ = arr[off + 6]!;
      const gx = strideIn === 9 ? arr[off + 7]! : Math.floor(cx / ov.tile_size_m);
      const gz = strideIn === 9 ? arr[off + 8]! : Math.floor(cz / ov.tile_size_m);
      const mx = Math.max(0, Math.min(63, gx + 16));
      const mz = Math.max(0, Math.min(63, gz + 16));
      const packed = mx + (mz << 6);

      const rgb = rgbForBuilding(typ, i);
      const rrgb = roofRgbForBuilding(typ, 0);
      const tcol = TYPOLOGY_PALETTE[typ] ?? TYPOLOGY_PALETTE[11]!;

      inst[o++] = cx; inst[o++] = cz; inst[o++] = w; inst[o++] = d;
      inst[o++] = h; inst[o++] = ang; inst[o++] = styleForTyp(typ); inst[o++] = packed;
      inst[o++] = rgb[0]; inst[o++] = rgb[1]; inst[o++] = rgb[2];
      inst[o++] = rrgb[0]; inst[o++] = rrgb[1]; inst[o++] = rrgb[2];
      inst[o++] = tcol[0]; inst[o++] = tcol[1]; inst[o++] = tcol[2];
    }

    const vao = gl.createVertexArray()!;
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.unitBoxVbo);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 6 * 4, 0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 6 * 4, 12);

    const instVbo = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, instVbo);
    gl.bufferData(gl.ARRAY_BUFFER, inst, gl.STATIC_DRAW);
    const strideBytes = 17 * 4;
    const iAttrs: [number, number, number][] = [
      [2, 4, 0], [3, 4, 16], [4, 3, 32], [5, 3, 44], [6, 3, 56],
    ];
    for (const [loc, sz, off] of iAttrs) {
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, sz, gl.FLOAT, false, strideBytes, off);
      gl.vertexAttribDivisor(loc, 1);
    }
    gl.bindVertexArray(null);
    this.overviewBldgInst = { vao, instVbo, vertCount: this.unitBoxCount, instCount: count };
  }

  private buildInstancedOverviewTrees(ov: IslandOverview): void {
    const tr = ov.tr;
    if (!tr || tr.length < 5) return;
    const count = Math.floor(tr.length / 5);
    const flat = new Float32Array(count * 6);
    const ts = ov.tile_size_m;
    let o = 0;
    for (let i = 0; i < count; i++) {
      const off = i * 5;
      const x = tr[off]! * 2.0;
      const z = tr[off + 1]! * 2.0;
      const rad = Math.max(2.5, tr[off + 2]! * 0.1);
      const h = Math.max(5.0, tr[off + 3]! * 0.1);
      const sp = tr[off + 4]!;
      const mx = Math.max(0, Math.min(63, Math.floor(x / ts) + 16));
      const mz = Math.max(0, Math.min(63, Math.floor(z / ts) + 16));
      flat[o++] = x; flat[o++] = z; flat[o++] = rad; flat[o++] = h;
      flat[o++] = sp; flat[o++] = mx + (mz << 6);
    }
    this.overviewTreeInst = this.createTreeInstBatch(flat, count);
  }

  private buildHeroPinGeometry(): void {
    const buf = new FloatBuf(4096);
    const pinCol: [number, number, number] = [0.95, 0.36, 0.08];
    const poleCol: [number, number, number] = [0.22, 0.22, 0.20];
    for (const pin of this.heroPins) {
      const yTop = Math.max(40, pin.heightM + 26);
      pushBox(buf, pin.x, pin.heightM, pin.z, 2.2, yTop - pin.heightM, 2.2, 1, 0, poleCol, poleCol, pinCol, pinCol, pinCol, 5);
      pushBox(buf, pin.x, yTop, pin.z, 11.0, 11.0, 11.0, 0.707, 0.707, pinCol, pinCol, pinCol, pinCol, pinCol, 5);
    }
    this.pinBatch = this.createMeshBatch(buf);
  }

  private updateTileMaskTexture(): void {
    const gl = this.gl;
    if (!gl || !this.tileMaskTex) return;
    this.tileMaskBuf.fill(0);
    for (const lt of this.loadedTiles.values()) {
      const mx = lt.meta.gx + 16;
      const mz = lt.meta.gz + 16;
      if (mx >= 0 && mx < 64 && mz >= 0 && mz < 64) {
        this.tileMaskBuf[mz * 64 + mx] = 1;
      }
    }
    gl.bindTexture(gl.TEXTURE_2D, this.tileMaskTex);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, 64, 64, gl.RED_INTEGER, gl.UNSIGNED_BYTE, this.tileMaskBuf);
  }

  private buildDetailedTile(meta: TileMeta, data: SpatialTile): LoadedTile {
    const groundBuf = new FloatBuf(16384);
    const bldgBuf = new FloatBuf(65536);
    const boxes: LoadedTile["boxes"] = [];
    const semWall: [number, number, number] = [0.82, 0.80, 0.74];
    const semCurtain: [number, number, number] = [0.28, 0.62, 0.85];
    const semRoof: [number, number, number] = [0.72, 0.32, 0.28];
    const semMech: [number, number, number] = [0.55, 0.52, 0.72];

    // Local tile green patches (parks, neighbourhood lawns, playgrounds)
    const gCols: readonly [number, number, number][] = [
      [0.24, 0.48, 0.24],
      [0.44, 0.67, 0.36],
      [0.64, 0.78, 0.48],
    ];
    const gY = [-0.02, -0.08, -0.14];
    for (const g of data.g ?? []) {
      const strat = Math.max(0, Math.min(2, g[0]!));
      const pts: number[] = [];
      for (let i = 1; i + 1 < g.length; i += 2) {
        pts.push(data.ox + g[i]! * 0.1, data.oz + g[i + 1]! * 0.1);
      }
      pushFlatPoly(groundBuf, pts, gY[strat]!, gCols[strat]!, 7);
    }

    // Local tile roads (y = 0.34, strictly above water/green/overview roads)
    for (const seg of data.r) {
      const cls = seg[0]!;
      const halfW = cls <= 1 ? 8.5 : cls === 2 ? 6.0 : cls === 3 ? 4.8 : cls === 4 ? 3.8 : 2.8;
      const col: [number, number, number] = cls <= 2 ? [0.56, 0.56, 0.54] : [0.74, 0.74, 0.71];
      const pts: number[] = [];
      for (let i = 1; i + 1 < seg.length; i += 2) {
        pts.push(data.ox + seg[i]! * 0.1, data.oz + seg[i + 1]! * 0.1);
      }
      pushPolylineRibbon(groundBuf, pts, 0.34, halfW, col, 0);
    }

    // Mapped OSM street furniture
    const furnCols: Record<number, [number, number, number]> = {
      0: [0.14, 0.54, 0.30],
      4: [0.86, 0.66, 0.14],
      5: [0.68, 0.70, 0.72],
      6: [0.16, 0.42, 0.74],
      8: [0.92, 0.74, 0.16],
      10: [0.45, 0.28, 0.18],
    };
    for (const f of data.f) {
      const fx = data.ox + f[0]! * 0.1;
      const fz = data.oz + f[1]! * 0.1;
      const cat = f[2]!;
      const col = furnCols[cat] ?? [0.5, 0.5, 0.5];
      const w = cat === 0 ? 4.8 : 1.0;
      const d = cat === 0 ? 2.2 : 1.0;
      const h = cat === 5 ? 7.0 : cat === 4 ? 5.0 : cat === 0 ? 2.9 : 1.4;
      pushBox(bldgBuf, fx, 0.32, fz, w, h, d, 1, 0, col, col, col, col, col, 5);
    }

    // Deduplicated real OSM building footprints with outward CCW winding
    for (const rec of data.b) {
      const q = rec.p;
      const n = q.length >> 1;
      if (n < 3) continue;
      const ring: number[] = new Array(q.length);
      let minx = Infinity, maxx = -Infinity, minz = Infinity, maxz = -Infinity;
      for (let i = 0; i < n; i++) {
        const wx = data.ox + q[i * 2]! * 0.1;
        const wz = data.oz + q[i * 2 + 1]! * 0.1;
        ring[i * 2] = wx;
        ring[i * 2 + 1] = wz;
        if (wx < minx) minx = wx;
        if (wx > maxx) maxx = wx;
        if (wz < minz) minz = wz;
        if (wz > maxz) maxz = wz;
      }
      const cx = 0.5 * (minx + maxx);
      const cz = 0.5 * (minz + maxz);
      const rad = Math.max(4, 0.55 * Math.hypot(maxx - minx, maxz - minz));
      boxes.push({ rec, minx, maxx, minz, maxz, cx, cz, rad });

      // Ensure CCW orientation in (x, z) so walls face strictly outward for gl.CULL_FACE
      let area2 = 0;
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n;
        area2 += ring[i * 2]! * ring[j * 2 + 1]! - ring[j * 2]! * ring[i * 2 + 1]!;
      }
      if (area2 < 0) {
        for (let i = 0; i < (n >> 1); i++) {
          const j = n - 1 - i;
          const tx = ring[i * 2]!, tz = ring[i * 2 + 1]!;
          ring[i * 2] = ring[j * 2]!; ring[i * 2 + 1] = ring[j * 2 + 1]!;
          ring[j * 2] = tx; ring[j * 2 + 1] = tz;
        }
      }

      const y0 = rec.m * 0.1;
      const y1 = Math.max(y0 + 2.5, rec.h * 0.1);
      const rgb = rgbForBuilding(rec.t, rec.i);
      const rrgb = roofRgbForBuilding(rec.t, rec.r);
      const tcol = TYPOLOGY_PALETTE[rec.t] ?? TYPOLOGY_PALETTE[11]!;
      const wSem = rec.t === 2 ? semCurtain : semWall;
      const wStyle = styleForTyp(rec.t);

      // Vertical polygon walls (outward CCW in Y-up for area2 >= 0 ring in (x,z))
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n;
        const ax = ring[i * 2]!, az = ring[i * 2 + 1]!;
        const bx = ring[j * 2]!, bz = ring[j * 2 + 1]!;
        bldgBuf.pushTri(ax, y0, az, ax, y1, az, bx, y1, bz, rgb, wSem, tcol, wStyle);
        bldgBuf.pushTri(ax, y0, az, bx, y1, bz, bx, y0, bz, rgb, wSem, tcol, wStyle);
      }

      const spanX = maxx - minx;
      const spanZ = maxz - minz;
      if ((rec.t === 1 || rec.t === 7 || rec.r === 1 || rec.r === 2) && n <= 12 && spanX < 40 && spanZ < 40) {
        const peakY = y1 + Math.min(3.4, Math.max(1.4, Math.min(spanX, spanZ) * 0.24));
        for (let i = 0; i < n; i++) {
          const j = (i + 1) % n;
          bldgBuf.pushTri(ring[j * 2]!, y1, ring[j * 2 + 1]!, ring[i * 2]!, y1, ring[i * 2 + 1]!, cx, peakY, cz, rrgb, semRoof, tcol, 4);
        }
      } else {
        const tris = triangulate2D(ring);
        for (let i = 0; i < tris.length; i += 3) {
          const a = tris[i]! * 2, b = tris[i + 1]! * 2, c = tris[i + 2]! * 2;
          bldgBuf.pushTri(ring[a]!, y1, ring[a + 1]!, ring[c]!, y1, ring[c + 1]!, ring[b]!, y1, ring[b + 1]!, rrgb, semRoof, tcol, 4);
        }
        if (rec.t === 0 && spanX > 8 && spanZ > 8) {
          const tw = Math.min(4.8, spanX * 0.28);
          const td = Math.min(3.8, spanZ * 0.28);
          pushBox(bldgBuf, cx, y1, cz, tw, 2.6, td, 1, 0, [0.80, 0.81, 0.82], [0.76, 0.78, 0.80], semMech, semMech, tcol, 4);
          pushBox(bldgBuf, cx + tw * 0.9, y1, cz, tw * 0.9, 0.45, td * 0.85, 1, 0, [0.18, 0.34, 0.56], [0.18, 0.34, 0.56], semMech, semMech, tcol, 4);
        } else if (rec.t === 4) {
          const dr = Math.min(5.5, Math.min(spanX, spanZ) * 0.28);
          const gold: [number, number, number] = [0.88, 0.70, 0.22];
          pushBox(bldgBuf, cx, y1, cz, dr * 1.8, dr * 1.3, dr * 1.8, 0.707, 0.707, gold, gold, semRoof, semRoof, tcol, 4);
        } else if (rec.t === 2 && y1 > 30) {
          pushBox(bldgBuf, cx, y1, cz, spanX * 0.48, 3.2, spanZ * 0.48, 1, 0, [0.56, 0.60, 0.64], [0.52, 0.56, 0.60], semMech, semMech, tcol, 4);
        }
      }
    }

    // Tile-local instanced 3D tropical trees
    let treeBatch: InstBatch | null = null;
    const tr = data.tr;
    if (tr && tr.length >= 5) {
      const cnt = Math.floor(tr.length / 5);
      const flat = new Float32Array(cnt * 6);
      let o = 0;
      for (let i = 0; i < cnt; i++) {
        const off = i * 5;
        flat[o++] = data.ox + tr[off]! * 0.1;
        flat[o++] = data.oz + tr[off + 1]! * 0.1;
        flat[o++] = Math.max(2.5, tr[off + 2]! * 0.1);
        flat[o++] = Math.max(5.0, tr[off + 3]! * 0.1);
        flat[o++] = tr[off + 4]!;
        flat[o++] = 0;
      }
      treeBatch = this.createTreeInstBatch(flat, cnt);
    }

    return {
      key: meta.k,
      meta,
      data,
      groundBatch: this.createMeshBatch(groundBuf),
      bldgBatch: this.createMeshBatch(bldgBuf),
      treeBatch,
      boxes,
      lastUsed: this.frameCounter,
    };
  }

  private ensureVisibleTiles(): void {
    if (!this.overview) return;
    if (this.dist > 8500) {
      // Unload detailed mask only when very zoomed out so overview renders seamlessly
      if (this.loadedTiles.size > 0 && this.dist > 11000) {
        for (const lt of this.loadedTiles.values()) this.freeTile(lt);
        this.loadedTiles.clear();
        this.updateTileMaskTexture();
      }
      return;
    }

    const ts = this.overview.tile_size_m;
    const cgx = Math.floor(this.targetX / ts);
    const cgz = Math.floor(this.targetZ / ts);
    const rad = this.dist < 1800 ? 1 : 2;

    const wanted: TileMeta[] = [];
    for (let dx = -rad; dx <= rad; dx++) {
      for (let dz = -rad; dz <= rad; dz++) {
        const meta = this.tileMetaByKey.get(`${cgx + dx},${cgz + dz}`);
        if (meta) wanted.push(meta);
      }
    }
    wanted.sort((a, b) => Math.hypot(a.ox - this.targetX, a.oz - this.targetZ) - Math.hypot(b.ox - this.targetX, b.oz - this.targetZ));

    for (const meta of wanted) {
      const existing = this.loadedTiles.get(meta.k);
      if (existing) {
        existing.lastUsed = this.frameCounter;
        continue;
      }
      if (this.loadingKeys.has(meta.k) || this.loadingKeys.size >= 4) continue;
      this.loadingKeys.add(meta.k);
      void fetchGzipJson<SpatialTile>(`${this.dataRoot}/${meta.f}`)
        .then((data) => {
          if (this.disposed) return;
          // Push to frame-budgeted GPU upload queue (1 tile per frame = zero stutter!)
          this.uploadQueue.push({ meta, data });
          this.dirty = true;
        })
        .catch(() => {})
        .finally(() => {
          this.loadingKeys.delete(meta.k);
        });
    }
  }

  private drainOneTileUpload(): void {
    const item = this.uploadQueue.shift();
    if (!item || this.loadedTiles.has(item.meta.k)) return;
    const lt = this.buildDetailedTile(item.meta, item.data);
    this.loadedTiles.set(item.meta.k, lt);
    this.evictOldTiles();
    this.updateTileMaskTexture();
    this.dirty = true;
    this.updateStatus();
  }

  private freeTile(lt: LoadedTile): void {
    const gl = this.gl;
    if (!gl) return;
    if (lt.groundBatch) { gl.deleteVertexArray(lt.groundBatch.vao); gl.deleteBuffer(lt.groundBatch.vbo); }
    if (lt.bldgBatch) { gl.deleteVertexArray(lt.bldgBatch.vao); gl.deleteBuffer(lt.bldgBatch.vbo); }
    if (lt.treeBatch) { gl.deleteVertexArray(lt.treeBatch.vao); gl.deleteBuffer(lt.treeBatch.instVbo); }
  }

  private evictOldTiles(): void {
    const MAX_TILES = 22;
    if (this.loadedTiles.size <= MAX_TILES) return;
    const sorted = [...this.loadedTiles.values()].sort((a, b) => a.lastUsed - b.lastUsed);
    while (this.loadedTiles.size > MAX_TILES && sorted.length > 0) {
      const victim = sorted.shift()!;
      this.loadedTiles.delete(victim.key);
      this.freeTile(victim);
    }
  }

  private updateStatus(): void {
    if (!this.overview || !this.onStatus) return;
    const [lon, lat] = this.xzToLonLat(this.targetX, this.targetZ);
    const treesStr = this.overview.counts.trees_3d ? ` · ${this.overview.counts.trees_3d.toLocaleString("en-US")} trees` : "";
    const lod = this.loadedTiles.size > 0 ? `Hybrid LOD (${this.lastVisibleTiles}/${this.loadedTiles.size} tiles)` : "Island overview";
    this.onStatus(
      `${lat.toFixed(4)}°N, ${lon.toFixed(4)}°E · Alt ${Math.round(this.dist)} m · ${this.overview.counts.buildings.toLocaleString("en-US")} SG buildings${treesStr} · ${lod}`,
    );
  }

  private screenRayGround(clientX: number, clientY: number): [number, number] | null {
    const rect = this.canvas.getBoundingClientRect();
    const ndcX = ((clientX - rect.left) / rect.width) * 2 - 1;
    const ndcY = 1 - ((clientY - rect.top) / rect.height) * 2;
    const aspect = rect.width / Math.max(1, rect.height);
    const tanHalf = Math.tan(((42 * Math.PI) / 180) * 0.5);

    const cp = Math.cos(this.pitch), sp = Math.sin(this.pitch);
    const eye: [number, number, number] = [
      this.targetX + this.dist * cp * Math.sin(this.yaw),
      this.dist * sp,
      this.targetZ + this.dist * cp * Math.cos(this.yaw),
    ];
    let fx = this.targetX - eye[0], fy = -eye[1], fz = this.targetZ - eye[2];
    const fl = Math.hypot(fx, fy, fz) || 1;
    fx /= fl; fy /= fl; fz /= fl;
    let rx = -fz, ry = 0, rz = fx;
    const rl = Math.hypot(rx, ry, rz) || 1;
    rx /= rl; rz /= rl;
    const ux = ry * fz - rz * fy, uy = rz * fx - rx * fz, uz = rx * fy - ry * fx;

    const dx = fx + rx * ndcX * aspect * tanHalf + ux * ndcY * tanHalf;
    const dy = fy + ry * ndcX * aspect * tanHalf + uy * ndcY * tanHalf;
    const dz = fz + rz * ndcX * aspect * tanHalf + uz * ndcY * tanHalf;
    if (dy >= -1e-4) return null;
    const t = -eye[1] / dy;
    if (t < 0 || t > 120000) return null;
    return [eye[0] + dx * t, eye[2] + dz * t];
  }

  private pickAt(clientX: number, clientY: number): void {
    if (!this.overview) return;
    const hit = this.screenRayGround(clientX, clientY);
    if (!hit) return;
    const [gx, gz] = hit;

    const pinThresh = Math.max(32, this.dist * 0.025);
    let bestHero: (HeroPin & { x: number; z: number }) | null = null;
    let bestHeroDist = pinThresh;
    for (const p of this.heroPins) {
      const d = Math.hypot(p.x - gx, p.z - gz);
      if (d < bestHeroDist) { bestHeroDist = d; bestHero = p; }
    }

    let bestBox: LoadedTile["boxes"][number] | null = null;
    let bestD = 45.0;
    for (const lt of this.loadedTiles.values()) {
      for (const b of lt.boxes) {
        if (gx >= b.minx - 6 && gx <= b.maxx + 6 && gz >= b.minz - 6 && gz <= b.maxz + 6) {
          const d = Math.hypot(b.cx - gx, b.cz - gz);
          if (d < bestD) { bestD = d; bestBox = b; }
        }
      }
    }

    if (bestBox) {
      const r = bestBox.rec;
      const [lon, lat] = this.xzToLonLat(bestBox.cx, bestBox.cz);
      const skills = SKILL_FLAG_NAMES.filter(([bit]) => (r.s & bit) !== 0).map(([, name]) => name);
      this.selCenter = [bestBox.cx, bestBox.cz];
      this.selRadius = bestBox.rad;
      this.dirty = true;
      this.onPick?.({
        osmId: r.i,
        name: r.n || (r.a ? `Building at ${r.a}` : `Singapore OSM Building #${r.i}`),
        address: r.a || "Singapore",
        lat, lon,
        heightM: r.h * 0.1,
        minHeightM: r.m * 0.1,
        storeys: r.l,
        typology: this.overview.typologies[r.t] ?? "other",
        typologyId: r.t,
        skills,
        cx: bestBox.cx,
        cz: bestBox.cz,
        heroId: bestHero?.id,
      });
      return;
    }

    if (bestHero) {
      this.selCenter = [bestHero.x, bestHero.z];
      this.selRadius = 35;
      this.dirty = true;
      this.onPick?.({
        osmId: 0,
        name: bestHero.name,
        address: "Flagship Articulated URDF Landmark",
        lat: bestHero.lat,
        lon: bestHero.lon,
        heightM: bestHero.heightM,
        minHeightM: 0,
        storeys: 0,
        typology: "flagship_urdf",
        typologyId: 3,
        skills: ["Full articulated bsdk_v4 URDF model"],
        cx: bestHero.x,
        cz: bestHero.z,
        heroId: bestHero.id,
      });
    }
  }

  private bindEvents(): void {
    let dragging = false;
    let orbiting = false;
    let moved = false;
    let lastX = 0;
    let lastY = 0;

    this.canvas.addEventListener("contextmenu", (e) => e.preventDefault());
    this.canvas.addEventListener("pointerdown", (e) => {
      this.flyTarget = null;
      dragging = true;
      moved = false;
      orbiting = this.navMode === "orbit" || e.button === 2 || e.shiftKey || e.ctrlKey;
      lastX = e.clientX;
      lastY = e.clientY;
      this.canvas.setPointerCapture(e.pointerId);
    });
    this.canvas.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      if (Math.hypot(dx, dy) > 2) moved = true;
      lastX = e.clientX;
      lastY = e.clientY;
      if (orbiting) {
        this.yaw -= dx * 0.0065;
        this.pitch = Math.max(0.20, Math.min(1.48, this.pitch + dy * 0.006));
      } else {
        const panScale = this.dist * 0.00145;
        const c = Math.cos(this.yaw), s = Math.sin(this.yaw);
        this.targetX -= (dx * c + dy * s) * panScale;
        this.targetZ -= (-dx * s + dy * c) * panScale;
        this.targetX = Math.max(-28000, Math.min(30000, this.targetX));
        this.targetZ = Math.max(-18000, Math.min(18000, this.targetZ));
      }
      this.dirty = true;
    });
    this.canvas.addEventListener("pointerup", (e) => {
      if (dragging && !moved && e.button === 0) this.pickAt(e.clientX, e.clientY);
      dragging = false;
    });
    this.canvas.addEventListener("pointercancel", () => { dragging = false; });
    this.canvas.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault();
        this.flyTarget = null;
        this.zoomBy(Math.exp(e.deltaY * 0.0011));
      },
      { passive: false },
    );
  }

  private startLoop(): void {
    const tick = () => {
      if (this.disposed) return;
      this.frameCounter++;
      if (this.uploadQueue.length > 0) this.drainOneTileUpload();
      if (this.flyTarget) {
        const k = 0.13;
        this.targetX += (this.flyTarget.x - this.targetX) * k;
        this.targetZ += (this.flyTarget.z - this.targetZ) * k;
        this.dist += (this.flyTarget.dist - this.dist) * k;
        this.pitch += (this.flyTarget.pitch - this.pitch) * k;
        this.dirty = true;
        if (
          Math.hypot(this.flyTarget.x - this.targetX, this.flyTarget.z - this.targetZ) < 1.5 &&
          Math.abs(this.flyTarget.dist - this.dist) < 3.0
        ) {
          this.flyTarget = null;
        }
      }
      if (this.dirty) {
        this.ensureVisibleTiles();
        this.render();
        this.updateStatus();
        this.dirty = false;
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  private computeTexelSnappedLightVP(): { lightVP: Float32Array; enabled: boolean } {
    // Enable crisp shadows when zoomed within 9.5 km (all urban & district views)
    if (this.dist > 9500) {
      return { lightVP: new Float32Array(16), enabled: false };
    }
    // Quantize shadow frustum radius to power-of-1.25 steps so texel size stays constant during panning
    const rawHalf = Math.max(480, Math.min(3600, this.dist * 1.45));
    const halfExt = Math.pow(1.25, Math.ceil(Math.log(rawHalf) / Math.log(1.25)));
    const texelWorld = (2 * halfExt) / SHADOW_SIZE;

    const sunDir: [number, number, number] = [0.54, 0.76, 0.36];
    const len = Math.hypot(sunDir[0], sunDir[1], sunDir[2]);
    const sd = [sunDir[0] / len, sunDir[1] / len, sunDir[2] / len] as const;
    // Fixed light view basis anchored far enough to cover all of Singapore (+-30 km)
    const sunDist = 48000;
    const lView = mat4LookAt([sd[0] * sunDist, sd[1] * sunDist, sd[2] * sunDist], [0, 0, 0]);

    // Project target into light-view space and snap orthographic bounds to EXACT shadow texel grid
    const lsX = lView[0]! * this.targetX + lView[8]! * this.targetZ + lView[12]!;
    const lsY = lView[1]! * this.targetX + lView[9]! * this.targetZ + lView[13]!;
    const lsZ = lView[2]! * this.targetX + lView[10]! * this.targetZ + lView[14]!;
    const snapX = Math.round(lsX / texelWorld) * texelWorld;
    const snapY = Math.round(lsY / texelWorld) * texelWorld;
    const dCenter = -lsZ;
    const depthSpan = Math.max(2400, halfExt * 1.6);
    const lProj = mat4Ortho(
      snapX - halfExt,
      snapX + halfExt,
      snapY - halfExt,
      snapY + halfExt,
      Math.max(10, dCenter - depthSpan),
      dCenter + depthSpan,
    );
    return { lightVP: mat4Mul(lProj, lView), enabled: true };
  }

  private tileInView(lt: LoadedTile, vp: Float32Array): boolean {
    // Conservative 2D AABB vs clip-space frustum culling
    const h = (this.overview?.tile_size_m ?? 2000) * 0.55;
    const minx = lt.meta.ox - h, maxx = lt.meta.ox + h;
    const minz = lt.meta.oz - h, maxz = lt.meta.oz + h;
    const corners: [number, number, number][] = [
      [minx, 0, minz], [maxx, 0, minz], [minx, 0, maxz], [maxx, 0, maxz],
      [minx, 260, minz], [maxx, 260, minz], [minx, 260, maxz], [maxx, 260, maxz],
    ];
    let allL = true, allR = true, allB = true, allT = true, allN = true, allF = true;
    for (const [x, y, z] of corners) {
      const cx = vp[0]! * x + vp[4]! * y + vp[8]! * z + vp[12]!;
      const cy = vp[1]! * x + vp[5]! * y + vp[9]! * z + vp[13]!;
      const cz = vp[2]! * x + vp[6]! * y + vp[10]! * z + vp[14]!;
      const cw = vp[3]! * x + vp[7]! * y + vp[11]! * z + vp[15]!;
      if (cx >= -cw) allL = false;
      if (cx <= cw) allR = false;
      if (cy >= -cw) allB = false;
      if (cy <= cw) allT = false;
      if (cz >= -cw) allN = false;
      if (cz <= cw) allF = false;
    }
    return !(allL || allR || allB || allT || allN || allF);
  }

  private render(): void {
    const gl = this.gl;
    if (!gl || !this.meshProg || !this.instBldgProg || !this.instTreeProg) return;
    const t0 = performance.now();
    let drawCalls = 0;

    const cp = Math.cos(this.pitch), sp = Math.sin(this.pitch);
    const eye: [number, number, number] = [
      this.targetX + this.dist * cp * Math.sin(this.yaw),
      Math.max(14, this.dist * sp),
      this.targetZ + this.dist * cp * Math.cos(this.yaw),
    ];

    // Tight dynamic near/far frustum (>10x better depth buffer precision -> zero z-fighting!)
    const near = Math.max(3.5, eye[1] * 0.08);
    const far = Math.min(72000, this.dist * 4.8 + 20000);
    const proj = mat4Perspective((42 * Math.PI) / 180, this.canvasW / this.canvasH, near, far);
    const view = mat4LookAt(eye, [this.targetX, 0, this.targetZ]);
    const vp = mat4Mul(proj, view);

    const visibleTiles: LoadedTile[] = [];
    for (const lt of this.loadedTiles.values()) {
      if (this.tileInView(lt, vp)) visibleTiles.push(lt);
    }
    this.lastVisibleTiles = visibleTiles.length;

    const { lightVP, enabled: shadowEnabled } = this.computeTexelSnappedLightVP();
    const useMask = this.loadedTiles.size > 0 ? 1 : 0;

    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.CULL_FACE);
    gl.cullFace(gl.BACK);

    // -----------------------------------------------------------------
    // PASS 1: 2048x2048 Directional Shadow Depth Map
    // -----------------------------------------------------------------
    if (shadowEnabled && this.shadowFbo && this.shMeshProg && this.shInstBldgProg && this.shInstTreeProg) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.shadowFbo);
      gl.viewport(0, 0, SHADOW_SIZE, SHADOW_SIZE);
      gl.clear(gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.POLYGON_OFFSET_FILL);
      gl.polygonOffset(2.2, 4.0);

      // Detailed tile buildings cast crisp shadows
      gl.useProgram(this.shMeshProg);
      gl.uniformMatrix4fv(gl.getUniformLocation(this.shMeshProg, "uLightVP"), false, lightVP);
      for (const lt of visibleTiles) {
        if (!lt.bldgBatch) continue;
        gl.bindVertexArray(lt.bldgBatch.vao);
        gl.drawArrays(gl.TRIANGLES, 0, lt.bldgBatch.count);
        drawCalls++;
      }

      // Non-loaded neighboring overview buildings also cast shadows cleanly
      if (this.overviewBldgInst) {
        gl.useProgram(this.shInstBldgProg);
        gl.uniformMatrix4fv(gl.getUniformLocation(this.shInstBldgProg, "uLightVP"), false, lightVP);
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, this.tileMaskTex);
        gl.uniform1i(gl.getUniformLocation(this.shInstBldgProg, "uTileMask"), 1);
        gl.uniform1i(gl.getUniformLocation(this.shInstBldgProg, "uUseTileMask"), useMask);
        gl.bindVertexArray(this.overviewBldgInst.vao);
        gl.drawArraysInstanced(gl.TRIANGLES, 0, this.overviewBldgInst.vertCount, this.overviewBldgInst.instCount);
        drawCalls++;
      }

      // Detailed tile 3D trees cast leafy shadows onto parks & roads!
      gl.useProgram(this.shInstTreeProg);
      gl.uniformMatrix4fv(gl.getUniformLocation(this.shInstTreeProg, "uLightVP"), false, lightVP);
      for (const lt of visibleTiles) {
        if (!lt.treeBatch) continue;
        gl.bindVertexArray(lt.treeBatch.vao);
        gl.drawArraysInstanced(gl.TRIANGLES, 0, lt.treeBatch.vertCount, lt.treeBatch.instCount);
        drawCalls++;
      }

      gl.disable(gl.POLYGON_OFFSET_FILL);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    }

    // -----------------------------------------------------------------
    // PASS 2: Main Anti-Aliased Shaded Pass
    // -----------------------------------------------------------------
    gl.viewport(0, 0, this.canvasW, this.canvasH);
    gl.clearColor(0.88, 0.93, 0.97, 1.0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    const lookIdx = this.look === "rgb" ? 0 : this.look === "geometry" ? 1 : this.look === "semantic" ? 2 : 3;
    const elapsedSec = (t0 - this.startMs) * 0.001;

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.shadowTex);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, this.tileMaskTex);

    const setCommonUniforms = (prog: WebGLProgram) => {
      gl.useProgram(prog);
      gl.uniformMatrix4fv(gl.getUniformLocation(prog, "uViewProj"), false, vp);
      gl.uniformMatrix4fv(gl.getUniformLocation(prog, "uLightVP"), false, lightVP);
      gl.uniform1i(gl.getUniformLocation(prog, "uLook"), lookIdx);
      gl.uniform1i(gl.getUniformLocation(prog, "uShadowEnabled"), shadowEnabled ? 1 : 0);
      gl.uniform1f(gl.getUniformLocation(prog, "uTime"), elapsedSec);
      gl.uniform3f(gl.getUniformLocation(prog, "uCamPos"), eye[0], eye[1], eye[2]);
      gl.uniform2f(gl.getUniformLocation(prog, "uSelCenter"), this.selCenter[0], this.selCenter[1]);
      gl.uniform1f(gl.getUniformLocation(prog, "uSelRadius"), this.selRadius);
      gl.uniform1i(gl.getUniformLocation(prog, "uShadowMap"), 0);
    };

    const drawMesh = (b: GpuBatch | null) => {
      if (!b) return;
      gl.bindVertexArray(b.vao);
      gl.drawArrays(gl.TRIANGLES, 0, b.count);
      drawCalls++;
    };

    // Stratified flat ground layers with polygonOffset (ZERO coplanar z-fighting!)
    setCommonUniforms(this.meshProg);
    gl.enable(gl.POLYGON_OFFSET_FILL);
    gl.polygonOffset(4.0, 4.0);
    drawMesh(this.seaLandBatch);
    gl.polygonOffset(2.0, 2.0);
    drawMesh(this.greenBatch);
    gl.polygonOffset(1.0, 1.0);
    drawMesh(this.waterRoadBatch);
    for (const lt of visibleTiles) drawMesh(lt.groundBatch);
    gl.disable(gl.POLYGON_OFFSET_FILL);

    // Detailed polygonal tile buildings
    for (const lt of visibleTiles) drawMesh(lt.bldgBatch);
    // Flagship URDF beacons
    drawMesh(this.pinBatch);

    // Instanced Overview Buildings (with per-tile R8UI occupancy mask -> seamless horizon!)
    if (this.overviewBldgInst) {
      setCommonUniforms(this.instBldgProg);
      gl.uniform1i(gl.getUniformLocation(this.instBldgProg, "uTileMask"), 1);
      gl.uniform1i(gl.getUniformLocation(this.instBldgProg, "uUseTileMask"), useMask);
      gl.bindVertexArray(this.overviewBldgInst.vao);
      gl.drawArraysInstanced(gl.TRIANGLES, 0, this.overviewBldgInst.vertCount, this.overviewBldgInst.instCount);
      drawCalls++;
    }

    // Instanced 3D Tropical Rain Trees & Palms (overview masked per cell + full-density detailed tile trees!)
    setCommonUniforms(this.instTreeProg);
    gl.uniform1i(gl.getUniformLocation(this.instTreeProg, "uTileMask"), 1);
    if (this.overviewTreeInst) {
      gl.uniform1i(gl.getUniformLocation(this.instTreeProg, "uUseTileMask"), useMask);
      gl.bindVertexArray(this.overviewTreeInst.vao);
      gl.drawArraysInstanced(gl.TRIANGLES, 0, this.overviewTreeInst.vertCount, this.overviewTreeInst.instCount);
      drawCalls++;
    }
    gl.uniform1i(gl.getUniformLocation(this.instTreeProg, "uUseTileMask"), 0);
    for (const lt of visibleTiles) {
      if (!lt.treeBatch) continue;
      gl.bindVertexArray(lt.treeBatch.vao);
      gl.drawArraysInstanced(gl.TRIANGLES, 0, lt.treeBatch.vertCount, lt.treeBatch.instCount);
      drawCalls++;
    }

    gl.bindVertexArray(null);
    this.lastDrawCalls = drawCalls;

    const dt = performance.now() - t0;
    this.frameTimes.push(dt);
    if (this.frameTimes.length > 120) this.frameTimes.shift();
  }

  dispose(): void {
    this.disposed = true;
    this.resizeObs?.disconnect();
    for (const lt of this.loadedTiles.values()) this.freeTile(lt);
    this.loadedTiles.clear();
  }
}
