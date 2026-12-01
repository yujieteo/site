
  var bufferView;
  var base64ReverseLookup = new Uint8Array(123/*'z'+1*/);
  for (var i = 25; i >= 0; --i) {
    base64ReverseLookup[48+i] = 52+i; // '0-9'
    base64ReverseLookup[65+i] = i; // 'A-Z'
    base64ReverseLookup[97+i] = 26+i; // 'a-z'
  }
  base64ReverseLookup[43] = 62; // '+'
  base64ReverseLookup[47] = 63; // '/'
  /** @noinline Inlining this function would mean expanding the base64 string 4x times in the source code, which Closure seems to be happy to do. */
  function base64DecodeToExistingUint8Array(uint8Array, offset, b64) {
    var b1, b2, i = 0, j = offset, bLength = b64.length, end = offset + (bLength*3>>2) - (b64[bLength-2] == '=') - (b64[bLength-1] == '=');
    for (; i < bLength; i += 4) {
      b1 = base64ReverseLookup[b64.charCodeAt(i+1)];
      b2 = base64ReverseLookup[b64.charCodeAt(i+2)];
      uint8Array[j++] = base64ReverseLookup[b64.charCodeAt(i)] << 2 | b1 >> 4;
      if (j < end) uint8Array[j++] = b1 << 4 | b2 >> 2;
      if (j < end) uint8Array[j++] = b2 << 6 | base64ReverseLookup[b64.charCodeAt(i+3)];
    }
    return uint8Array;
  }
function initActiveSegments(imports) {
  base64DecodeToExistingUint8Array(bufferView, 1048576, "ZGVzdCBpcyBvdXQgb2YgYm91bmRzFnNsaWNlIGluZGV4IHN0YXJ0cyBhdCDADSBidXQgZW5kcyBhdCDAACBpbmRleCBvdXQgb2YgYm91bmRzOiB0aGUgbGVuIGlzIMASIGJ1dCB0aGUgaW5kZXggaXMgwAAScmFuZ2Ugc3RhcnQgaW5kZXggwCIgb3V0IG9mIHJhbmdlIGZvciBzbGljZSBvZiBsZW5ndGggwAAQcmFuZ2UgZW5kIGluZGV4IMAiIG91dCBvZiByYW5nZSBmb3Igc2xpY2Ugb2YgbGVuZ3RoIMAAL3J1c3RjLzU4Y2Y4ZjljMzViMzU1MTk5NzI3NjI3ZDA3YWUzNGE0ZTI4NDZkNjcvbGlicmFyeS9jb3JlL3NyYy9zbGljZS9pbmRleC5ycwBzcmMvbGliLnJzAAA0ARAACgAAAH8AAAAOAAAANAEQAAoAAABTAAAAFwAAADQBEAAKAAAAVQAAABkAAAA0ARAACgAAAIMAAAAUAAAANAEQAAoAAACQAAAAHQAAADQBEAAKAAAAkQAAAB0AAAA0ARAACgAAAKoAAAAUAAAANAEQAAoAAACrAAAADwAAADQBEAAKAAAAuwAAAA0AAAA0ARAACgAAALwAAAATAAAANAEQAAoAAADIAAAAFAAAADQBEAAKAAAAZAAAABwAAAA0ARAACgAAAG0AAAAiAAAANAEQAAoAAABtAAAAEgAAADQBEAAKAAAAUQAAABEAAADkABAATwAAAPEDAAAzAAAA5AAQAE8AAAD8AwAANwAAADAwMDEwMjAzMDQwNTA2MDcwODA5MTAxMTEyMTMxNDE1MTYxNzE4MTkyMDIxMjIyMzI0MjUyNjI3MjgyOTMwMzEzMjMzMzQzNTM2MzczODM5NDA0MTQyNDM0NDQ1NDY0NzQ4NDk1MDUxNTI1MzU0NTU1NjU3NTg1OTYwNjE2MjYzNjQ2NTY2Njc2ODY5NzA3MTcyNzM3NDc1NzY3Nzc4Nzk4MDgxODI4Mzg0ODU4Njg3ODg4OTkwOTE5MjkzOTQ5NTk2OTc5ODk5YXR0ZW1wdCB0byBjYWxjdWxhdGUgdGhlIHJlbWFpbmRlciB3aXRoIGEgZGl2aXNvciBvZiB6ZXJv");
}
function wasm2js_trap() { throw new Error('abort'); }

  function wasm2js_memory_copy(dest, source, size) {
    // TODO: traps on invalid things
    bufferView.copyWithin(dest, source, source + size);
  }
      
function asmFunc(imports) {
 var buffer = new ArrayBuffer(1114112);
 var HEAP8 = new Int8Array(buffer);
 var HEAP16 = new Int16Array(buffer);
 var HEAP32 = new Int32Array(buffer);
 var HEAPU8 = new Uint8Array(buffer);
 var HEAPU16 = new Uint16Array(buffer);
 var HEAPU32 = new Uint32Array(buffer);
 var HEAPF32 = new Float32Array(buffer);
 var HEAPF64 = new Float64Array(buffer);
 var Math_imul = Math.imul;
 var Math_fround = Math.fround;
 var Math_abs = Math.abs;
 var Math_clz32 = Math.clz32;
 var Math_min = Math.min;
 var Math_max = Math.max;
 var Math_floor = Math.floor;
 var Math_ceil = Math.ceil;
 var Math_trunc = Math.trunc;
 var Math_sqrt = Math.sqrt;
 var global$0 = 1048576;
 function $0($0_1, $1, $2_1) {
  block1 : {
   if ($2_1 >>> 0 <= 256) {
    if ($1 >>> 0 > $2_1 >>> 0) {
     break block1
    }
    HEAP32[$0_1 + 4 >> 2] = $2_1;
    HEAP32[$0_1 >> 2] = $1;
    return;
   }
   $10(0, $2_1, 1049136);
   wasm2js_trap();
  }
  $10($1, $2_1, 1049152);
  wasm2js_trap();
 }
 
 function $2() {
  var $0_1 = 0, $1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  block1 : {
   block : {
    $3_1 = HEAPU8[1049425];
    if (($3_1 - 2 & 255) >>> 0 > 3) {
     break block
    }
    if ($3_1 >>> 0 <= HEAPU8[1049426]) {
     break block1
    }
    if (HEAPU8[1049427] > 8) {
     break block1
    }
    if (HEAPU8[1049428] > 3) {
     break block1
    }
    $1 = HEAPU8[1049430];
    $0_1 = HEAPU8[1049429];
    block3 : {
     if (($0_1 | 0) == 255) {
      if ($1 >>> 0 < 51) {
       break block3
      }
      break block1;
     }
     if ($1 >>> 0 > 50) {
      break block1
     }
     if ($0_1 >>> 0 > $3_1 >>> 0) {
      break block1
     }
    }
    $0_1 = 6;
    while (1) {
     if (HEAPU8[$0_1 + 1049425 | 0] >= 6) {
      break block1
     }
     $0_1 = $0_1 + 1 | 0;
     if (($0_1 | 0) != 11) {
      continue
     }
     break;
    };
    block5 : {
     if ($1 >>> 0 < 216) {
      if (!$1) {
       break block5
      }
      $0_1 = 0;
      while (1) {
       if (HEAPU8[$0_1 + 1049466 | 0] >= 25) {
        break block1
       }
       $0_1 = $0_1 + 1 | 0;
       if (($1 | 0) != ($0_1 | 0)) {
        continue
       }
       break;
      };
      break block5;
     }
     $10(41, $1 + 41 | 0, 1049120);
     wasm2js_trap();
    }
    while (1) {
     block8 : {
      block7 : {
       if (($2_1 | 0) != 245) {
        $1 = HEAPU8[$2_1 + 1049436 | 0];
        $4_1 = $1 >>> 0 < 6;
        if (!$4_1) {
         break block1
        }
        $0_1 = Math_imul($2_1, 5) + 16 | 0;
        $5_1 = $1 + $0_1 | 0;
        if ($5_1 >>> 0 >= 257) {
         break block7
        }
        if (!$1) {
         break block8
        }
        $0_1 = $0_1 + 1049425 | 0;
        while (1) {
         if (HEAPU8[$0_1 | 0] >= 25) {
          break block
         }
         $0_1 = $0_1 + 1 | 0;
         $1 = $1 - 1 | 0;
         if ($1) {
          continue
         }
         break;
        };
        break block8;
       }
       $11(256, 1048912);
       wasm2js_trap();
      }
      $10($0_1, $5_1, 1048928);
      wasm2js_trap();
     }
     $2_1 = $2_1 + 1 | 0;
     if (($2_1 | 0) != ($3_1 | 0)) {
      continue
     }
     break;
    };
    break block1;
   }
   $4_1 = 0;
  }
  return $4_1;
 }
 
 function $3() {
  return 1049425;
 }
 
 function $4() {
  var $0_1 = 0, $1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12 = 0, $13 = 0, $14 = 0, $15 = 0, $16 = 0, $17 = 0;
  $8_1 = global$0 - 16 | 0;
  global$0 = $8_1;
  $4_1 = -1;
  block9 : {
   block : {
    if (!$2()) {
     break block
    }
    $4_1 = 0;
    if (!HEAPU8[1049428]) {
     break block
    }
    if (!HEAPU8[1049429]) {
     break block
    }
    $0_1 = 6;
    while (1) {
     if (HEAPU8[$0_1 + 1049425 | 0] == 5) {
      $0_1 = $0_1 + 1 | 0;
      if (($0_1 | 0) != 11) {
       continue
      }
      break block;
     }
     break;
    };
    $5_1 = HEAPU8[1049426];
    $0_1 = $5_1 + 11 | 0;
    block3 : {
     block7 : {
      block4 : {
       if ($5_1 >>> 0 <= 244) {
        $2_1 = HEAPU8[$0_1 + 1049425 | 0];
        if (!$2_1) {
         break block3
        }
        while (1) {
         $0_1 = Math_imul($4_1, 3);
         $3_1 = $0_1 + 99 | 0;
         $0_1 = $0_1 + 96 | 0;
         if ($3_1 >>> 0 < $0_1 >>> 0) {
          break block4
         }
         if ($3_1 >>> 0 >= 257) {
          break block4
         }
         HEAP8[$0_1 + 1049427 | 0] = 255;
         HEAP8[$0_1 + 1049426 | 0] = $1;
         HEAP8[$0_1 + 1049425 | 0] = 0;
         $0_1 = $4_1 + 1 | 0;
         if (!(HEAPU8[1049427] >= 8)) {
          $0_1 = Math_imul($0_1, 3);
          $3_1 = $0_1 + 99 | 0;
          $0_1 = $0_1 + 96 | 0;
          if ($3_1 >>> 0 < $0_1 >>> 0) {
           break block7
          }
          if ($3_1 >>> 0 >= 257) {
           break block7
          }
          HEAP8[$0_1 + 1049427 | 0] = 255;
          HEAP8[$0_1 + 1049426 | 0] = $1;
          HEAP8[$0_1 + 1049425 | 0] = 1;
          $0_1 = $4_1 + 2 | 0;
         }
         $4_1 = $0_1;
         $1 = $1 + 1 | 0;
         if ($2_1 >>> 0 > ($1 & 255) >>> 0) {
          continue
         }
         break;
        };
        break block3;
       }
       $11($0_1, 1048944);
       wasm2js_trap();
      }
      $10($0_1, $3_1, 1048896);
      wasm2js_trap();
     }
     $10($0_1, $3_1, 1048896);
     wasm2js_trap();
    }
    if (!HEAPU8[1049427]) {
     break block
    }
    $6_1 = HEAPU8[1049425];
    if (!$6_1) {
     break block
    }
    $13 = $8_1 + 12 | 0;
    $14 = 0 - $5_1 | 0;
    $0_1 = $6_1;
    while (1) {
     $1 = 0 - $0_1 | 0;
     $0_1 = $7_1 + 11 | 0;
     $9_1 = Math_imul($7_1, 5) + 16 | 0;
     while (1) {
      if (($0_1 + $14 | 0) == 11) {
       $9_1 = $9_1 + 5 | 0;
       $0_1 = $0_1 + 1 | 0;
       if (($0_1 + $1 | 0) != 11) {
        continue
       }
       break block;
      }
      break;
     };
     HEAP16[$8_1 + 12 >> 1] = 770;
     if ($0_1 >>> 0 > 255) {
      break block9
     }
     $7_1 = $0_1 - 10 | 0;
     $15 = $0_1 - 11 | 0;
     $1 = 0;
     $16 = $0_1 + 1049425 | 0;
     while (1) {
      $17 = $1;
      block10 : {
       $11_1 = HEAPU8[$16 | 0];
       if (!$11_1) {
        break block10
       }
       $5_1 = HEAPU8[$1 + $13 | 0];
       $0_1 = 0;
       $3_1 = 0;
       block15 : {
        while (1) {
         $1 = $0_1 + $9_1 | 0;
         if ($1 >>> 0 <= 255) {
          $1 = HEAPU8[$1 + 1049425 | 0];
          if (($5_1 | 0) == 2) {
           $1 = (($1 & 255) >>> 0) / 5 | 0
          } else {
           $1 = ((($1 & 255) >>> 0) % 5 | 0) + 1 | 0
          }
          $12 = 1 << ($1 & 7);
          if (!($3_1 & $12)) {
           $2_1 = Math_imul($4_1, 3);
           $10_1 = $2_1 + 99 | 0;
           $2_1 = $2_1 + 96 | 0;
           if ($10_1 >>> 0 < $2_1 >>> 0) {
            break block15
           }
           if ($10_1 >>> 0 >= 257) {
            break block15
           }
           HEAP8[$2_1 + 1049427 | 0] = $15;
           HEAP8[$2_1 + 1049426 | 0] = $1;
           HEAP8[$2_1 + 1049425 | 0] = $5_1;
           $3_1 = $3_1 | $12;
           $4_1 = $4_1 + 1 | 0;
          }
          $0_1 = $0_1 + 1 | 0;
          if (($11_1 | 0) != ($0_1 | 0)) {
           continue
          }
          break block10;
         }
         break;
        };
        $11($1, 1048976);
        wasm2js_trap();
       }
       $10($2_1, $10_1, 1048896);
       wasm2js_trap();
      }
      $1 = 1;
      if (!($17 & 1)) {
       continue
      }
      break;
     };
     $0_1 = $7_1 >>> 0 > $6_1 >>> 0 ? $7_1 : $6_1;
     if ($7_1 >>> 0 < $6_1 >>> 0) {
      continue
     }
     break;
    };
   }
   global$0 = $8_1 + 16 | 0;
   return $4_1 | 0;
  }
  $11($0_1, 1048960);
  wasm2js_trap();
 }
 
 function $5($0_1, $1, $2_1) {
  $0_1 = $0_1 | 0;
  $1 = $1 | 0;
  $2_1 = $2_1 | 0;
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0;
  $6_1 = global$0 - 16 | 0;
  global$0 = $6_1;
  block23 : {
   block : {
    if ($0_1 >>> 0 > 3) {
     break block
    }
    if (($1 | $2_1) >>> 0 > 255) {
     break block
    }
    if (!$2()) {
     break block
    }
    if (!HEAPU8[1049428]) {
     break block
    }
    $8_1 = HEAPU8[1049429];
    if (!$8_1) {
     break block
    }
    $3_1 = 6;
    while (1) {
     if (HEAPU8[$3_1 + 1049425 | 0] == 5) {
      $3_1 = $3_1 + 1 | 0;
      if (($3_1 | 0) != 11) {
       continue
      }
      break block;
     }
     break;
    };
    $3_1 = HEAPU8[1049426];
    block11 : {
     block15 : {
      block12 : {
       block6 : {
        block7 : {
         block3 : {
          block5 : {
           if ($0_1 >>> 0 <= 1) {
            if (($2_1 | 0) != 255) {
             break block
            }
            $2_1 = $3_1 + 11 | 0;
            if ($3_1 >>> 0 > 244) {
             break block3
            }
            $2_1 = HEAPU8[$2_1 + 1049425 | 0];
            if ($2_1 >>> 0 <= ($1 & 255) >>> 0) {
             break block
            }
            if (HEAPU8[1049427] >= 8 ? $0_1 : 0) {
             break block
            }
            $5_1 = Math_imul($3_1, 5) + 16 | 0;
            $4_1 = $1 + $5_1 | 0;
            if ($4_1 >>> 0 < 256) {
             break block5
            }
            $11($4_1, 1048992);
            wasm2js_trap();
           }
           if (($2_1 & 255) == ($3_1 | 0)) {
            break block
           }
           $7_1 = HEAPU8[1049427];
           if (!$7_1) {
            break block
           }
           if (HEAPU8[1049425] <= ($2_1 & 255) >>> 0) {
            break block
           }
           if ($2_1 >>> 0 > 244) {
            break block6
           }
           $3_1 = Math_imul($2_1, 5) + 16 | 0;
           $2_1 = HEAPU8[$2_1 + 1049436 | 0];
           $5_1 = $3_1 + $2_1 | 0;
           if ($5_1 >>> 0 >= 257) {
            break block7
           }
           if (!$2_1) {
            break block
           }
           $3_1 = $3_1 + 1049425 | 0;
           $5_1 = ($0_1 | 0) != 2;
           while (1) {
            $0_1 = HEAPU8[$3_1 | 0];
            if ($5_1) {
             $0_1 = ((($0_1 & 255) >>> 0) % 5 | 0) + 1 | 0
            } else {
             $0_1 = (($0_1 & 255) >>> 0) / 5 | 0
            }
            if (($0_1 | 0) != ($1 & 255)) {
             $3_1 = $3_1 + 1 | 0;
             $2_1 = $2_1 - 1 | 0;
             if (!$2_1) {
              break block
             }
             continue;
            }
            break;
           };
           HEAP8[1049427] = $7_1 - 1;
           break block11;
          }
          $7_1 = HEAPU8[$4_1 + 1049425 | 0];
          $2_1 = $2_1 + $5_1 | 0;
          $0($6_1 + 8 | 0, $4_1 + 1 | 0, $2_1);
          $5_1 = HEAP32[$6_1 + 8 >> 2];
          $1 = HEAP32[$6_1 + 12 >> 2] - $5_1 | 0;
          if (256 - $1 >>> 0 < $4_1 >>> 0) {
           break block12
          }
          if ($1) {
           wasm2js_memory_copy($4_1 + 1049425 | 0, $5_1 + 1049425 | 0, $1)
          }
          if (($0_1 | 0) == 1) {
           HEAP8[1049427] = HEAPU8[1049427] + 1;
           break block15;
          }
          $0_1 = $7_1;
          $4_1 = ($0_1 >>> 0) / 5 | 0;
          block17 : {
           if ($0_1 >>> 0 <= 24) {
            $0_1 = HEAPU8[$4_1 + 1049431 | 0];
            if (($0_1 | 0) == ($7_1 - Math_imul($4_1, 5) & 255)) {
             break block17
            }
           }
           HEAP8[1049428] = HEAPU8[1049428] - 1;
           break block15;
          }
          $1 = $4_1 + 1049431 | 0;
          $4_1 = $0_1 + 1 | 0;
          HEAP8[$1 | 0] = $4_1;
          if (($4_1 & 255) != 5) {
           break block15
          }
          $4_1 = HEAPU8[1049427] + 1 & 255;
          HEAP8[1049427] = $4_1 >>> 0 >= 8 ? 8 : $4_1;
          break block15;
         }
         $11($2_1, 1049072);
         wasm2js_trap();
        }
        $10($3_1, $5_1, 1049104);
        wasm2js_trap();
       }
       $11($2_1 + 11 | 0, 1049088);
       wasm2js_trap();
      }
      $9(1048576, 43, 1049008);
      wasm2js_trap();
     }
     block19 : {
      $4_1 = HEAPU8[1049430];
      if ($4_1) {
       $3_1 = $2_1 - 1 | 0;
       if ($2_1 >>> 0 < 257) {
        break block19
       }
       $11($3_1, 1049024);
       wasm2js_trap();
      }
      $3_1 = $3_1 + 1049436 | 0;
      HEAP8[$3_1 | 0] = HEAPU8[$3_1 | 0] - 1;
      break block11;
     }
     HEAP8[$3_1 + 1049425 | 0] = HEAPU8[1049466];
     $0($6_1, 42, $4_1 + 41 | 0);
     $0_1 = HEAP32[$6_1 >> 2];
     $3_1 = HEAP32[$6_1 + 4 >> 2] - $0_1 | 0;
     if ($3_1 - 216 >>> 0 > 40) {
      if ($3_1) {
       wasm2js_memory_copy(1049466, $0_1 + 1049425 | 0, $3_1)
      }
      HEAP8[1049430] = HEAPU8[1049430] - 1;
      if (($4_1 | 0) != 1) {
       break block11
      }
      HEAP8[1049429] = HEAPU8[1049425];
      break block11;
     }
     $9(1048576, 43, 1049040);
     wasm2js_trap();
    }
    if (($8_1 | 0) != 255) {
     HEAP8[1049429] = HEAPU8[1049429] - 1
    }
    $3_1 = HEAPU8[1049425];
    if (!$3_1) {
     break block23
    }
    $4_1 = 1;
    HEAP8[1049426] = ((HEAPU8[1049426] + 1 & 255) >>> 0) % ($3_1 >>> 0);
   }
   global$0 = $6_1 + 16 | 0;
   return $4_1 | 0;
  }
  $9(1049368, 115, 1049056);
  wasm2js_trap();
 }
 
 function $6($0_1, $1, $2_1, $3_1, $4_1, $5_1, $6_1) {
  $0_1 = $0_1 | 0;
  $1 = $1 | 0;
  $2_1 = $2_1 | 0;
  $3_1 = $3_1 | 0;
  $4_1 = $4_1 | 0;
  $5_1 = $5_1 | 0;
  $6_1 = $6_1 | 0;
  var $7_1 = 0;
  $7_1 = 1;
  block : {
   if (!$0_1) {
    break block
   }
   if (!$1) {
    break block
   }
   $7_1 = ($6_1 + ($5_1 + ($4_1 + ($2_1 + $3_1 | 0) | 0) | 0) | 0) == 25;
  }
  return $7_1 | 0;
 }
 
 function $7($0_1, $1) {
  $0_1 = $0_1 | 0;
  $1 = $1 | 0;
  var $2_1 = 0;
  if ($0_1 >>> 0 <= 24) {
   $2_1 = ((($0_1 & 255) >>> 0) % 5 | 0) == ($1 | 0)
  }
  return $2_1 | 0;
 }
 
 function $8($0_1, $1, $2_1, $3_1, $4_1, $5_1) {
  $0_1 = $0_1 | 0;
  $1 = $1 | 0;
  $2_1 = $2_1 | 0;
  $3_1 = $3_1 | 0;
  $4_1 = $4_1 | 0;
  $5_1 = $5_1 | 0;
  return ($0_1 ? $5_1 + ($4_1 + ($3_1 + ($1 + $2_1 | 0) | 0) | 0) | 0 : 0) | 0;
 }
 
 function $9($0_1, $1, $2_1) {
  var $3_1 = 0;
  $3_1 = global$0 - 32 | 0;
  global$0 = $3_1;
  HEAP32[$3_1 + 16 >> 2] = $1;
  HEAP32[$3_1 + 12 >> 2] = $0_1;
  HEAP16[$3_1 + 28 >> 1] = 1;
  HEAP32[$3_1 + 24 >> 2] = $2_1;
  HEAP32[$3_1 + 20 >> 2] = $3_1 + 12;
  wasm2js_trap();
 }
 
 function $10($0_1, $1, $2_1) {
  var $3_1 = 0, $4_1 = 0;
  $3_1 = global$0 - 32 | 0;
  global$0 = $3_1;
  block2 : {
   block1 : {
    if ($0_1 >>> 0 <= 256) {
     if ($1 >>> 0 > 256) {
      break block1
     }
     $4_1 = 1;
     if ($0_1 >>> 0 <= $1 >>> 0) {
      break block2
     }
     HEAP32[$3_1 + 8 >> 2] = $0_1;
     HEAP32[$3_1 + 12 >> 2] = $1;
     HEAP32[$3_1 + 24 >> 2] = $3_1 + 12;
     HEAP32[$3_1 + 28 >> 2] = $4_1;
     HEAP32[$3_1 + 16 >> 2] = $3_1 + 8;
     HEAP32[$3_1 + 20 >> 2] = $4_1;
     $9(1048597, $3_1 + 16 | 0, $2_1);
     wasm2js_trap();
    }
    HEAP32[$3_1 + 8 >> 2] = $0_1;
    HEAP32[$3_1 + 12 >> 2] = 256;
    HEAP32[$3_1 + 24 >> 2] = $3_1 + 12;
    $4_1 = 1;
    HEAP32[$3_1 + 28 >> 2] = $4_1;
    HEAP32[$3_1 + 16 >> 2] = $3_1 + 8;
    HEAP32[$3_1 + 20 >> 2] = $4_1;
    $9(1048692, $3_1 + 16 | 0, $2_1);
    wasm2js_trap();
   }
   HEAP32[$3_1 + 8 >> 2] = $1;
   HEAP32[$3_1 + 12 >> 2] = 256;
   HEAP32[$3_1 + 24 >> 2] = $3_1 + 12;
   $4_1 = 1;
   HEAP32[$3_1 + 28 >> 2] = $4_1;
   HEAP32[$3_1 + 16 >> 2] = $3_1 + 8;
   HEAP32[$3_1 + 20 >> 2] = $4_1;
   $9(1048749, $3_1 + 16 | 0, $2_1);
   wasm2js_trap();
  }
  HEAP32[$3_1 + 8 >> 2] = $1;
  HEAP32[$3_1 + 12 >> 2] = 256;
  HEAP32[$3_1 + 24 >> 2] = $3_1 + 12;
  HEAP32[$3_1 + 28 >> 2] = $4_1;
  HEAP32[$3_1 + 16 >> 2] = $3_1 + 8;
  HEAP32[$3_1 + 20 >> 2] = $4_1;
  $9(1048749, $3_1 + 16 | 0, $2_1);
  wasm2js_trap();
 }
 
 function $11($0_1, $1) {
  var $2_1 = 0;
  $2_1 = global$0 - 32 | 0;
  global$0 = $2_1;
  HEAP32[$2_1 + 12 >> 2] = 256;
  HEAP32[$2_1 + 8 >> 2] = $0_1;
  HEAP32[$2_1 + 24 >> 2] = $2_1 + 8;
  $0_1 = 1;
  HEAP32[$2_1 + 28 >> 2] = $0_1;
  HEAP32[$2_1 + 16 >> 2] = $2_1 + 12;
  HEAP32[$2_1 + 20 >> 2] = $0_1;
  $9(1048637, $2_1 + 16 | 0, $1);
  wasm2js_trap();
 }
 
 bufferView = HEAPU8;
 initActiveSegments(imports);
 function __wasm_memory_size() {
  return buffer.byteLength >> 16;
 }
 
 function __wasm_memory_grow(pagesToAdd) {
  pagesToAdd = pagesToAdd | 0;
  var oldPages = __wasm_memory_size() | 0;
  var newPages = oldPages + pagesToAdd | 0;
  if ((oldPages < newPages) && (newPages < 65536)) {
   var newBuffer = new ArrayBuffer(newPages << 16);
   var newHEAP8 = new Int8Array(newBuffer);
   newHEAP8.set(HEAP8);
   HEAP8 = new Int8Array(newBuffer);
   HEAP16 = new Int16Array(newBuffer);
   HEAP32 = new Int32Array(newBuffer);
   HEAPU8 = new Uint8Array(newBuffer);
   HEAPU16 = new Uint16Array(newBuffer);
   HEAPU32 = new Uint32Array(newBuffer);
   HEAPF32 = new Float32Array(newBuffer);
   HEAPF64 = new Float64Array(newBuffer);
   buffer = newBuffer;
   bufferView = HEAPU8;
  }
  return oldPages;
 }
 
 return {
  "memory": Object.create(Object.prototype, {
   "grow": {
    "value": __wasm_memory_grow
   }, 
   "buffer": {
    "get": function () {
     return buffer;
    }
    
   }
  }), 
  "engine_buffer": $3, 
  "engine_moves": $4, 
  "engine_next": $5, 
  "engine_over": $6, 
  "engine_playable": $7, 
  "engine_score": $8
 };
}

var retasmFunc = asmFunc({
});
export var memory = retasmFunc.memory;
export var engine_buffer = retasmFunc.engine_buffer;
export var engine_moves = retasmFunc.engine_moves;
export var engine_next = retasmFunc.engine_next;
export var engine_over = retasmFunc.engine_over;
export var engine_playable = retasmFunc.engine_playable;
export var engine_score = retasmFunc.engine_score;
