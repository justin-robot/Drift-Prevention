export interface MatchProfile {
  name: string;
  matchDate: string;
  matchDateFormatted: string;
  sharedInterests: string[];
  questionnaireSnippet: string;
}

export const mockMatch: MatchProfile = {
  name: "Sarah",
  matchDate: "2025-04-06",
  matchDateFormatted: "April 6",
  sharedInterests: [
    "Sunday morning farmers markets",
    "Documentary films about food and culture",
    "Planning trips you may or may not take",
  ],
  questionnaireSnippet:
    "You both said you'd rather cook together than go out, and that you value depth over spontaneity in how you spend time.",
};

export const mockUser = {
  firstName: "Justin",
};
