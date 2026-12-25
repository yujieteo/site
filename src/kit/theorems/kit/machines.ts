export type PackState = { kind: "loading" } | { kind: "ready" } | { kind: "failed"; reason: string };
export type PackEvent = { kind: "decoded" } | { kind: "decode-failed"; reason: string };

export function packStep(state: PackState, event: PackEvent): PackState {
  if (state.kind !== "loading") return state;
  return event.kind === "decoded" ? { kind: "ready" } : { kind: "failed", reason: event.reason };
}

export type StorageState = "unknown" | "available" | "unavailable";
export type StorageEvent = "read-ok" | "read-failed" | "write-ok" | "write-failed";

export function storageStep(state: StorageState, event: StorageEvent): StorageState {
  switch (event) {
    case "read-ok":
      return state === "unknown" ? "available" : state;
    case "write-ok":
      return "available";
    case "read-failed":
    case "write-failed":
      return "unavailable";
  }
}

export type UndoState = { kind: "idle" } | { kind: "offered"; message: string };
export type UndoEvent = { kind: "offer"; message: string } | { kind: "undo" } | { kind: "expire" };

export function undoStep(state: UndoState, event: UndoEvent): UndoState {
  switch (event.kind) {
    case "offer":
      return { kind: "offered", message: event.message };
    case "undo":
    case "expire":
      return state.kind === "offered" ? { kind: "idle" } : state;
  }
}
