# Spec 3: Check-In Page UI & State Machine

**Owner:** Agent 3
**Dependencies:** Spec 1 (Foundation) must be complete
**Outputs:** `/app/checkin/page.tsx` and related components

---

## Progress Checklist

Mark items with `[x]` when complete.

### Blocked By
- [x] Spec 1: **FOUNDATION COMPLETE** checked off

### Core Files
- [x] `/app/checkin/page.tsx` created
- [x] State machine (`useReducer`) implemented
- [x] Framer Motion transitions configured (300ms fade + slide)

### Components
- [x] `EmailHeader` — Wordmark + meta line (inlined in page.tsx)
- [x] `EmailFooter` — Signoff + wordmark (inlined in page.tsx)
- [x] `ResponseCard` — Clickable card with hover/active states (inlined in page.tsx)
- [ ] `MessageEditor.tsx` — Textarea + regenerate + send buttons (Spec 4)

### UI States
- [x] **RECAP** — AI-generated relationship summary with "Continue" button
- [x] **RECAP** — API endpoint `/api/generate-recap` created
- [x] **CHECKIN** — Email view with 3 response cards (formerly INITIAL)
- [x] **CHECKIN** — Optional free-text field (intentionally omitted per spec guidance)
- [x] **STILL_BUILDING** — Acknowledgment message
- [x] **RAN_COURSE** — Acknowledgment message
- [x] **DRIFTED** — Transition message (placeholder for Spec 4)
- [ ] **GENERATING** — Streaming text display (Spec 4)
- [ ] **EDITING** — Editable textarea with buttons (Spec 4)
- [ ] **SENT** — Confirmation message (Spec 4)

### Interactions
- [x] Cards have hover state
- [x] Cards have active/pressed state (whileTap scale)
- [x] Card click triggers correct state transition
- [x] All transitions animate with Framer Motion
- [ ] Textarea is read-only during GENERATING (Spec 4)
- [ ] Textarea is editable during EDITING (Spec 4)
- [ ] Regenerate button re-runs generation (Spec 4)
- [ ] Send button transitions to SENT (Spec 4)
- [ ] User edits are preserved in textarea (Spec 4)

### Mock AI (temporary)
- [ ] Mock `generateReachout` function implemented (Spec 4)
- [ ] Streams text character-by-character (Spec 4)
- [ ] Works without API dependency (Spec 4)

### Verification
- [x] All state transitions work correctly (INITIAL → STILL_BUILDING/RAN_COURSE/DRIFTED)
- [x] Mobile layout works at 380px
- [x] No console errors
- [x] No back button (intentional)
- [ ] Lighthouse performance >90 on desktop

### Integration Ready
- [ ] Mock generator can be swapped for `streamReachout` from `/lib/api.ts` (Spec 4)
- [x] **OUTCOME ACKNOWLEDGMENT SCREENS COMPLETE (Spec 3)**

### After Spec 4 Integration
- [ ] Real API integration tested
- [ ] **CHECK-IN FULLY COMPLETE**

---

## Scope

Build the entire check-in flow UI, including the state machine, all visual states, and Framer Motion transitions. For the AI-generated message, use a **mock function** that Agent 4 will replace with the real API call.

---

## Files to Create

### 1. `/app/checkin/page.tsx`

The main check-in page. Uses `useReducer` to manage flow state.

**State Machine:**
```typescript
type State =
  | { status: "INITIAL" }
  | { status: "STILL_BUILDING" }
  | { status: "RAN_COURSE" }
  | { status: "DRIFTED" }
  | { status: "GENERATING"; message: string }
  | { status: "EDITING"; message: string }
  | { status: "SENT" };

type Action =
  | { type: "SELECT_STILL_BUILDING" }
  | { type: "SELECT_RAN_COURSE" }
  | { type: "SELECT_DRIFTED" }
  | { type: "APPEND_TEXT"; text: string }
  | { type: "GENERATION_COMPLETE" }
  | { type: "UPDATE_MESSAGE"; message: string }
  | { type: "SEND" }
  | { type: "REGENERATE" };
```

**Transitions (Framer Motion):**
- All state changes animate with fade + slight slide (y: 10px → 0)
- Duration: 300ms, ease-out
- Use `AnimatePresence` with `mode="wait"` for clean transitions

---

## UI States

### RECAP — Relationship Summary (AI-Generated)

**Purpose:** Create emotional warmth before asking check-in question. Reminds user why they matched, triggering nostalgia and increasing likelihood of reconnection.

**Header:**
- `<Wordmark />` centered
- Meta line: "Date Drop · Week 5 check-in"

**Body (AI-Generated):**
- Warm greeting: "Remember {matchName}?"
- Summary paragraph referencing shared interests and questionnaire snippet
- Tone: nostalgic, warm, personal — not corporate
- Generated via `/api/generate-recap` endpoint

**Example Output:**
> "Remember Sarah?
>
> Five weeks ago, you both lit up about Sunday morning farmers markets and getting lost in food documentaries. You said you'd rather cook together than go out — and that depth matters more than spontaneity.
>
> We're checking in to see what's grown since then."

**CTA:**
- Button: "Continue →" — transitions to CHECKIN state

**API Endpoint:** `/api/generate-recap`
- POST with match data
- Returns warm, personalized recap paragraph
- ~50-80 words, conversational tone

---

### CHECKIN — The Response Options (formerly INITIAL)

**Header:**
- `<Wordmark />` centered
- Meta line below: "Date Drop · Week 5 check-in" (small, muted)

**Body:**
- Greeting: "Hi {userName}," (from mockMatch)
- Opening: "It's been {weeksAgo} weeks since we matched you with {matchName} on {matchDate}."
- Reflective line: "We're checking in on what's grown since then."
- Spacer

**Three Response Cards:**
Each card is a clickable button with:
- Title (serif, larger)
- Subtitle (sans, muted, one line)

Cards:
1. **"Still building something"** — "Things are progressing, in whatever form that takes."
2. **"Drifted, but I'd like to reconnect"** — "Life got busy. I'd like to reach out."
3. **"Ran its course"** — "We've moved on, and that's okay."

**Optional Free-Text Field:**
- Below the cards: "Anything else you'd like to share?"
- Simple textarea, cosmetic only (no persistence needed for demo)
- Can be omitted if it clutters the UI

Card styling:
- Border: subtle (1px, muted color or slightly darker background)
- Padding: generous (p-6)
- Hover: slight background tint or border color change
- Active/pressed: more prominent border or background
- Full width on mobile, can be stacked or side-by-side on desktop

**Footer:**
- Signoff: "— The Date Drop team"
- `<Wordmark />` small variant below

---

### STILL_BUILDING — Acknowledgment

Replace email body with:
- "Glad to hear it."
- "We'll check back in a few weeks."
- Signoff and wordmark

Optional: small dev banner at bottom showing "✓ Outcome recorded: STILL_BUILDING" (muted, small)

---

### RAN_COURSE — Acknowledgment

Replace email body with:
- "Thanks for letting us know."
- "Your next match drops Friday."
- Signoff and wordmark

Optional: small dev banner showing "✓ Outcome recorded: RAN_COURSE"

---

### DRIFTED — Transition Message

Brief transition state (can auto-advance after 1.5s or on user read):
- "Reaching out after a gap is awkward."
- "Here's a draft to make it easier — edit it however you want."

Then transition to GENERATING.

---

### GENERATING — AI Message Loading

- Show the message textarea, initially empty or with streaming text
- Text streams in character-by-character or chunk-by-chunk
- Textarea is read-only during generation
- Show subtle loading indicator (pulsing cursor or "Writing..." label)

**Mock implementation for now:**
```typescript
async function generateReachout(): AsyncGenerator<string> {
  const mockMessage = `Hey Sarah! It's been a while — life got busy on my end, but I was just thinking about that conversation we had about the farmers market. Would love to grab coffee sometime and catch up if you're free. No pressure either way!`;

  for (const char of mockMessage) {
    await new Promise(r => setTimeout(r, 20));
    yield char;
  }
}
```

Agent 4 will replace this with the real API call.

---

### EDITING — Editable Message

- Textarea with the generated message, now editable
- "Regenerate" button (small, secondary style) — triggers REGENERATE action, goes back to GENERATING
- "Send to Sarah" button (primary style) — triggers SEND action

Textarea styling:
- Match brand (warm background, subtle border)
- Generous padding
- Auto-resize to content height (or fixed ~6 rows)

---

### SENT — Confirmation

- "Sent."
- "We'll nudge Sarah too — independently, so this feels organic on both sides."
- Signoff and wordmark

This surfaces the "asymmetric nudge" design concept.

---

## Component Structure (Suggested)

```
/app/checkin/
  page.tsx              # Main component with useReducer
  components/
    EmailHeader.tsx     # Wordmark + meta line
    EmailFooter.tsx     # Signoff + wordmark
    ResponseCard.tsx    # Clickable card component
    MessageEditor.tsx   # Textarea + buttons for GENERATING/EDITING states
```

---

## Acceptance Criteria

- [ ] All three response options render and are clickable
- [ ] Clicking each option transitions to correct state with animation
- [ ] Cards have hover and active states
- [ ] GENERATING state shows streaming text effect (mock is fine)
- [ ] EDITING state allows text editing
- [ ] Regenerate button works (re-runs mock generation)
- [ ] Send button transitions to SENT state
- [ ] All transitions use Framer Motion (300ms, fade + slide)
- [ ] Mobile layout works at 380px
- [ ] No back button (intentional)

---

## Integration Point for Agent 4

Agent 4 will provide a function with this signature:
```typescript
// In /lib/api.ts or similar
export async function* streamReachout(match: MatchProfile): AsyncGenerator<string> {
  // Calls /api/generate-reachout and yields streamed text
}
```

Replace the mock `generateReachout` with this import when Agent 4's work is ready.
