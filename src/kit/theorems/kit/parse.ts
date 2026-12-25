type Kind = "string" | "number" | "object" | "array";

export type Shape = Readonly<Record<string, Kind>>;

const isRecord = (value: unknown): value is Record<string, unknown> => value !== null && typeof value === "object" && !Array.isArray(value);

function kindOf(value: unknown): Kind | "other" {
  if (Array.isArray(value)) return "array";
  if (isRecord(value)) return "object";
  if (typeof value === "string") return "string";
  if (typeof value === "number") return "number";
  return "other";
}

export function assertShape<T>(value: unknown, shape: Shape | "array", where: string): asserts value is T {
  if (shape === "array") {
    if (!Array.isArray(value)) throw new Error(`${where} is not of kind array.`);
    return;
  }
  if (!isRecord(value)) throw new Error(`${where} is not of kind object.`);
  for (const [key, kind] of Object.entries(shape)) {
    if (kindOf(value[key]) !== kind) throw new Error(`${where}.${key} is not of kind ${kind}.`);
  }
}

export type PackBlob =
  | { url: string }
  | { bytes: number; gz_bytes: number; sha256: string; gz: string };

export const PACK_BLOB: Shape = { bytes: "number", gz_bytes: "number", sha256: "string", gz: "string" };

export function assertPackBlob(value: unknown, where: string): asserts value is PackBlob {
  if (!isRecord(value)) throw new Error(`${where} is not of kind object.`);
  if (typeof value.url === "string" && value.url.length > 0) return;
  assertShape<PackBlob>(value, PACK_BLOB, where);
}

export function parseKnown(value: unknown): Record<string, number> {
  if (!isRecord(value)) throw new Error("The saved profile is not of kind object.");
  const known: Record<string, number> = {};
  for (const [id, depth] of Object.entries(value)) {
    if (typeof depth !== "number") throw new Error(`The saved depth of ${id.slice(0, 40)} is not of kind number.`);
    known[id] = depth;
  }
  return known;
}
