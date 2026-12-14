import type { SavedLocation } from "./types";

export type Action =
  | { type: "ADD"; payload: SavedLocation }
  | { type: "REMOVE"; payload: { id: string } }
  | { type: "FETCH_START"; payload: { id: string } }
  | { type: "FETCH_SUCCESS"; payload: { id: string; weather: SavedLocation["weather"] } }
  | { type: "FETCH_ERROR"; payload: { id: string; error: string } };

export function savedLocationsReducer(
  state: SavedLocation[],
  action: Action
): SavedLocation[] {
  switch (action.type) {
    case "ADD":
      return [...state, action.payload];
    case "REMOVE":
      return state.filter((loc) => loc.id !== action.payload.id);
    case "FETCH_START":
      return state.map((loc) =>
        loc.id === action.payload.id
          ? { ...loc, status: "loading", error: undefined }
          : loc
      );
    case "FETCH_SUCCESS":
      return state.map((loc) =>
        loc.id === action.payload.id
          ? { ...loc, status: "success", weather: action.payload.weather }
          : loc
      );
    case "FETCH_ERROR":
      return state.map((loc) =>
        loc.id === action.payload.id
          ? { ...loc, status: "error", error: action.payload.error }
          : loc
      );
    default:
      return state;
  }
}