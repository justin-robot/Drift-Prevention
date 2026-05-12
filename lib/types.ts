export type CheckinState =
  | "RECAP"
  | "INITIAL"
  | "STILL_BUILDING"
  | "RAN_COURSE"
  | "DRIFTED"
  | "GENERATING"
  | "EDITING"
  | "SENT";

// Re-export MatchProfile from mock-match for convenience
export type { MatchProfile } from "./mock-match";
