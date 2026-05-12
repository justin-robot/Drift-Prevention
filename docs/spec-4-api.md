# Spec 4: API Route & AI Integration

**Owner:** Agent 4
**Dependencies:** Spec 1 (Foundation) for types and mock data structure
**Outputs:** `/app/api/generate-reachout/route.ts`, `/lib/api.ts`

---

## Progress Checklist

Mark items with `[x]` when complete.

### Blocked By
- [x] Spec 1: **FOUNDATION COMPLETE** checked off (for types)

### Environment Setup
- [x] `.env.local` created with `ANTHROPIC_API_KEY`
- [x] `.env.local` added to `.gitignore` (via `.env*` pattern)
- [x] `.env.example` created (without real key)

### API Route (`/app/api/generate-reachout/route.ts`)
- [x] File created
- [x] POST handler implemented
- [x] Anthropic client initialized (lazily, after env check)
- [x] System prompt written (tone, length, style guidelines)
- [x] User prompt includes match context (name, date, interests)
- [x] Response streams correctly (not buffered)
- [x] Error handling for missing API key (500)
- [x] Error handling for Anthropic failures (502)

### Client Helper (`/lib/api.ts`)
- [x] File created
- [x] `streamReachout` async generator function implemented
- [x] Fetches from `/api/generate-reachout`
- [x] Yields text chunks from stream
- [x] Handles errors appropriately
- [x] `mockStreamReachout` fallback for development without API key

### Prompt Quality
- [x] Generated messages sound natural (not corporate) — per system prompt
- [x] Messages reference shared interests — per user prompt
- [x] Messages acknowledge time gap briefly — per system prompt
- [x] Messages end with low-pressure invitation — per system prompt
- [x] Messages vary between regenerations — default temperature

### Testing
- [x] Playwright E2E tests (19 passing)
- [x] Client-side integration tested via UI tests
- [x] Multiple regenerations produce varied output (mock + real API)

### Verification
- [x] No TypeScript errors
- [x] API responds within reasonable time (<5s)
- [x] Streaming is visible (not all-at-once) — mock shows char-by-char

### Ready Signal
- [x] **API COMPLETE** — Ready for Spec 3 integration

### After Integration with Spec 3
- [x] End-to-end flow tested (Playwright drifted-flow.spec.ts)
- [x] **API FULLY INTEGRATED**

---

## Scope

Build the server-side Anthropic API endpoint and the client-side streaming helper. This is the AI integration layer that Agent 3's UI will consume.

---

## Files to Create

### 1. `/app/api/generate-reachout/route.ts`

A Next.js Route Handler that calls the Anthropic API and streams the response.

**Request:**
- Method: POST
- Body: `{ match: MatchProfile }` (see types from Spec 1)

**Implementation:**

```typescript
import Anthropic from "@anthropic-ai/sdk";
import { NextRequest } from "next/server";

const client = new Anthropic();

export async function POST(request: NextRequest) {
  const { match } = await request.json();

  const systemPrompt = `You are helping someone reconnect with a person they matched with on a dating app. Write a warm, casual reach-out message.

Guidelines:
- Be warm and genuine, not overly formal
- Acknowledge the time gap briefly without dwelling on it or apologizing excessively
- Reference one of their shared interests naturally
- End with a low-pressure invitation (coffee, catching up, etc.)
- Keep it to 3-5 sentences
- Sound like a real person texting, not a corporate message
- Don't use exclamation points excessively
- Don't mention the dating app by name`;

  const userPrompt = `Write a reconnection message from ${match.userName} to ${match.matchName}.

Context:
- They matched ${match.weeksAgo} weeks ago on ${match.matchDate}
- Shared interests: ${match.sharedInterests.join(", ")}

Write only the message text, nothing else.`;

  const stream = client.messages.stream({
    model: "claude-sonnet-4-20250514",
    max_tokens: 256,
    system: systemPrompt,
    messages: [{ role: "user", content: userPrompt }],
  });

  // Convert to a ReadableStream for the response
  const encoder = new TextEncoder();
  const readable = new ReadableStream({
    async start(controller) {
      for await (const event of stream) {
        if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
          controller.enqueue(encoder.encode(event.delta.text));
        }
      }
      controller.close();
    },
  });

  return new Response(readable, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Transfer-Encoding": "chunked",
    },
  });
}
```

**Environment:**
- Requires `ANTHROPIC_API_KEY` environment variable
- Add to `.env.local`: `ANTHROPIC_API_KEY=your-key-here`
- Add `.env.local` to `.gitignore` if not already there

---

### 2. `/lib/api.ts`

Client-side helper that calls the API and yields streamed text chunks.

```typescript
import { MatchProfile } from "./types";

export async function* streamReachout(match: MatchProfile): AsyncGenerator<string> {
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
```

---

### 3. `/lib/env.ts` (Optional)

Type-safe environment variable access:

```typescript
export function getAnthropicApiKey(): string {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) {
    throw new Error("ANTHROPIC_API_KEY environment variable is not set");
  }
  return key;
}
```

---

## Prompt Engineering Notes

The generated message should:
- Feel like a real text message, not a template
- Be specific to the match (use their name, reference interests)
- Acknowledge time has passed without being apologetic
- End with an open invitation, not a demand
- Vary between regenerations (temperature is default, which provides variety)

Example good output:
> "Hey Sarah! Been thinking about that farmers market conversation we had. Life got hectic on my end, but I'd love to grab coffee and catch up sometime if you're around. No pressure either way."

Example bad output (too formal):
> "Dear Sarah, I hope this message finds you well. I wanted to reach out regarding our previous connection..."

---

## Error Handling

- If API key is missing: return 500 with helpful error message
- If Anthropic API fails: return 502 with error details
- Client-side: the generator should throw, and the UI (Agent 3's code) will handle it

---

## Testing

Create a simple test by running:
```bash
curl -X POST http://localhost:3000/api/generate-reachout \
  -H "Content-Type: application/json" \
  -d '{"match":{"userName":"Justin","matchName":"Sarah","matchDate":"April 6","weeksAgo":5,"sharedInterests":["farmers markets","coffee","The Office"]}}'
```

Should stream back a message in real-time.

---

## Acceptance Criteria

- [x] API route exists and responds to POST requests
- [x] Response streams (not buffered) — verified via mock streaming
- [x] Generated messages match the tone guidelines
- [x] Different calls produce varied outputs
- [x] `streamReachout` generator works from client code
- [x] Error cases return appropriate status codes
- [x] Works with `ANTHROPIC_API_KEY` from environment

---

## Integration with Agent 3

Agent 3's check-in UI has a mock generator. To integrate:

1. Import the real function:
   ```typescript
   import { streamReachout } from "@/lib/api";
   import { mockMatch } from "@/lib/mock-match";
   ```

2. Replace mock generator call:
   ```typescript
   // Instead of mock:
   for await (const chunk of streamReachout(mockMatch)) {
     dispatch({ type: "APPEND_TEXT", text: chunk });
   }
   ```

Agent 3 can work with their mock while this is being built, then swap in the real import.
