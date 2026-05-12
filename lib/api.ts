import type { MatchProfile } from "./types";

export async function* streamReachout(
  match: MatchProfile
): AsyncGenerator<string> {
  const response = await fetch("/api/generate-reachout", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ match }),
  });

  if (!response.ok) {
    throw new Error("Failed to generate message");
  }

  const reader = response.body?.getReader();
  if (!reader) {
    throw new Error("No response body");
  }

  const decoder = new TextDecoder();

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    yield decoder.decode(value, { stream: true });
  }
}

// Mock generator for development without API key
export async function* mockStreamReachout(
  match: MatchProfile
): AsyncGenerator<string> {
  const mockMessage = `Hey ${match.name}! It's been a while — life got busy on my end, but I was just thinking about that conversation we had about ${match.sharedInterests[0]?.toLowerCase() || "things we have in common"}. Would love to grab coffee sometime and catch up if you're free. No pressure either way!`;

  for (const char of mockMessage) {
    await new Promise((r) => setTimeout(r, 20));
    yield char;
  }
}
