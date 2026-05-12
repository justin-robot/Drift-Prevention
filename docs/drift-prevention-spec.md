# Date Drop — Check-In & Drift Prevention Prototype

**A self-contained demo built for an internship application to The Relationship Company.**

---

## Context

Date Drop's matching model is trained on real-world outcomes, but the company's outcome data is likely thin and front-loaded — captured (if at all) in the first week or two after a match. The richest training signal lives at week 5+, when a match has either become something real, fizzled, or drifted. That data is currently invisible to the company.

A second problem sits underneath: matches that initially had momentum sometimes drift apart simply because nobody reached out first. The company can't directly observe drift — interactions happen privately, off-platform — so any solution has to route through user self-reflection rather than surveillance.

This prototype solves both problems with a single flow: a longitudinal check-in email that prevents drift by helping users notice it themselves, and captures durable outcome data as a byproduct.

## Goals

- Demonstrate the idea end-to-end as a hosted, interactive artifact
- Match The Relationship Company's existing visual brand (serif display type, warm off-white palette, restrained editorial layout)
- Show real AI integration via the Anthropic API for the reach-out assist
- Stay buildable in a weekend — high craft bar, intentionally low engineering bar

## Non-Goals

- No real email sending — the email is rendered as a web page
- No persistent backend, database, or auth — all state is in-memory or URL-driven
- No integration with any real Date Drop system
- No mobile-app version — desktop-first, mobile-responsive web only

---

## User Flow Overview

1. **Landing** — visitor arrives at the demo, sees a brief framing of what they're looking at
2. **The check-in email** — rendered as a web page styled like an editorial HTML email, sent 5 weeks after a (mock) match
3. **Three-option response** — user clicks one of three states for the match
4. **Branch by response:**
   - *Still building something* → brief acknowledgment, sets outcome flag, ends flow
   - *Drifted, but I'd like to reconnect* → reach-out assist flow
   - *Ran its course* → brief acknowledgment, sets outcome flag, ends flow
5. **Reach-out assist** (drift branch only) — AI-generated, editable message + mock send confirmation
6. **Memo page** — separate route with the written rationale for the design

---

## Functional Requirements

### 1. Landing Page (`/`) — ❌ Not Started

- [ ] Single hero-style page with The Relationship Company branding
- [ ] Short framing paragraph: "This is a prototype of a longitudinal check-in flow for Date Drop. Click through to see the experience."
- [ ] Primary CTA button: "Open the check-in" → navigates to `/checkin`
- [ ] Secondary link: "Read the memo" → navigates to `/memo`
- [ ] Footer: name, link to source on GitHub

### 2. Check-In Email View (`/checkin`) — ❌ Not Started

The centerpiece. Rendered as a static page that looks like an HTML email.

**Header**
- [ ] "THE RELATIONSHIP COMPANY" wordmark at top, matching the brand's serif treatment
- [ ] Small meta line: "Date Drop · Week 5 check-in"

**Body**
- [ ] Greeting using a mock user's first name (e.g., "Hi Justin,")
- [ ] Opening line that acknowledges the match by name and date: "It's been five weeks since we matched you with Sarah on April 6."
- [ ] A reflective sentence framing the prompt — *not* a survey question. Something like: "We're checking in on what's grown since then."
- [ ] Three response options, rendered as large, clearly-clickable cards:
  1. **Still building something** — for active connections
  2. **Drifted, but I'd like to reconnect** — for the drift-prevention case
  3. **Ran its course** — for closed/inactive matches
- [ ] Each card has a subtitle clarifying its meaning in one line
- [ ] Optional free-text field below the cards: "Anything else you'd like to share?" (purely cosmetic for the demo; doesn't need to persist)

**Footer**
- [ ] Small print, matching brand style: signed off from "The Date Drop team" with the brand wordmark below

**Behavior**
- [ ] Clicking any of the three cards transitions to the appropriate next state
- [ ] Cards have a subtle hover state and a clear active/selected state
- [ ] No back button — the email simulates a real one-shot interaction
- [ ] All three cards advance via animated transition (Framer Motion fade/slide, ~300ms)

### 3. Outcome Acknowledgment (Options 1 and 3) — ❌ Not Started

For "Still building something" and "Ran its course":

- [ ] Replace the email body with a short acknowledgment
- [ ] "Still building something" → "Glad to hear it. We'll check back in a few weeks."
- [ ] "Ran its course" → "Thanks for letting us know. Your next match drops Friday."
- [ ] Both states display the same elegant signoff and brand mark
- [ ] Quietly indicate (in a small dev-mode banner, optional) that an outcome flag was recorded — this is what the training-data byproduct looks like
- [ ] No further interaction needed

### 4. Reach-Out Assist Flow (Option 2) — ❌ Not Started

The drift-prevention branch. The most functionally rich state.

**Step A — transition message**
- [ ] Replace email body with: "Reaching out after a gap is awkward. Here's a draft to make it easier — edit it however you want."

**Step B — AI-generated message**
- [ ] Call the Anthropic API (`claude-sonnet-4-20250514` or current equivalent) to generate a reach-out message
- [ ] Prompt context includes:
  - Mock match profile data (name, original match date, two or three shared-interest bullets from the original matching questionnaire)
  - Tone instructions: warm, specific, acknowledges the gap without dwelling on it, ends with a low-pressure invitation
  - Length constraint: 3–5 sentences
- [ ] Render the response with a streaming-text effect so the user sees it generate in real time
- [ ] Display the result inside an editable `<textarea>`, pre-filled with the generated text
- [ ] Show a small "regenerate" button that re-runs the API call if the user doesn't like the draft

**Step C — send confirmation (mock)**
- [ ] "Send" button below the editable message
- [ ] Clicking it triggers a confirmation state: "Sent. We'll nudge Sarah too — independently, so this feels organic on both sides."
- [ ] This is where the "asymmetric nudge" design choice gets surfaced
- [ ] No actual email is sent

### 5. Memo Page (`/memo`) — ❌ Not Started

A separate route with the written rationale. One page, well-typeset.

Sections:
- [ ] **The problem** — outcome-data gap + drift, in two short paragraphs
- [ ] **The constraint** — interactions are private; can't observe directly
- [ ] **The design principle** — route through self-reflection, not surveillance
- [ ] **Why three options, not one** — the drift-prevention state is only reachable with the three-option structure
- [ ] **The byproduct** — outcome flags as training data for the matching model
- [ ] **Where this leads** — wedge into a broader relationship-tending product line (friend, mentor, collaborator matches all have the same drift pattern)

Should read like a memo to Henry Weng, not a portfolio caption. ~600 words.

---

## Visual Design Spec

The brand is established and must be matched precisely. Reference: the careers page screenshot.

**Typography**
- [x] Display: a Didone-style serif (e.g., Playfair Display, GT Super Display, or similar) for "THE RELATIONSHIP COMPANY" and major headers — *Playfair Display configured*
- [x] Body: a clean sans-serif (Inter or similar) at ~16–17px, generous line height (~1.6) — *Inter configured, 17px/1.6*
- [ ] All caps for the wordmark with tight letter spacing

**Color palette**
- [x] Background: warm off-white (~#EDECE5, the careers page background) — *configured*
- [x] Primary text: near-black (~#1A1A1A) — *configured*
- [x] Secondary text: muted gray (~#666) — *configured as --muted*
- [x] Accent / link: a single muted accent color, used sparingly (consider a dusty terracotta or muted forest, not blue) — *#A67C5B terracotta configured*

**Layout**
- [ ] Centered column, max-width ~640px on desktop
- [ ] Generous vertical rhythm
- [ ] Cards (response options) have subtle borders or background tint, no heavy drop shadows
- [ ] Transitions are slow and considered — no bouncy spring animations

**Mobile**
- [ ] Single-column, full-width cards
- [ ] Same typography scaled appropriately
- [ ] Tested at 380px width minimum

---

## Technical Spec

**Stack**
- [x] Next.js 15 (App Router) on Vercel — *installed (v16.2.6)*
- [x] TypeScript — *installed (v5)*
- [x] Tailwind CSS for styling — *installed (v4)*
- [x] Framer Motion for state transitions — *installed (v12.38.0)*
- [x] `@anthropic-ai/sdk` for the reach-out assist — *installed (v0.95.2)*
- [x] No database — state is component-local or URL-param-driven

**Anthropic API integration**
- [x] API key stored as a Vercel environment variable (`ANTHROPIC_API_KEY`) — *.env.local created*
- [ ] Single server-side route: `/api/generate-reachout`
  - Accepts: match context (name, original match date, shared interests)
  - Returns: streaming text response
  - Uses `claude-sonnet-4-20250514` (or update to current Sonnet)
  - System prompt should encode the brand voice and the constraints described in section 4 step B
- [ ] Client uses fetch with `ReadableStream` to render the streaming output

**Mock data**
- [x] A single hardcoded "Sarah" match profile lives in `/lib/mock-match.ts`
- [x] Includes: name, match date, 3 shared-interest bullets, original questionnaire snippet
- [ ] Used by both the check-in display and the reach-out generation

**Routes**
- [ ] `/` — landing
- [ ] `/checkin` — the email + response flow (single page, internal state machine)
- [ ] `/memo` — the written rationale
- [ ] `/api/generate-reachout` — server-side Anthropic API call

**State management**
- [ ] Single check-in flow uses a `useReducer` with states: `INITIAL`, `STILL_BUILDING`, `DRIFTED`, `RAN_COURSE`, `GENERATING`, `EDITING`, `SENT`
- [x] No need for global state, persistence, or auth

**Deployment**
- [ ] Vercel, custom subdomain (e.g., `datedrop-checkin.vercel.app` or a personal subdomain)
- [ ] Source on GitHub, link in landing-page footer

---

## Out of Scope (Possible Follow-Ups)

These are not part of the prototype but could be mentioned in the memo as natural extensions:

- The "nudge the other side" mechanic as a real two-sided email system
- Adapting the same flow for friend matches, mentor matches, etc.
- A user-facing dashboard showing "what we've learned from your last N matches"
- Integration with Date Drop's actual match data pipeline

---

## Acceptance Checklist

Before submitting:

- [ ] All three response options render and transition correctly on desktop and mobile
- [ ] Reach-out generation actually calls the Anthropic API and streams the response
- [ ] Regenerate button works and produces a different message
- [ ] Editing the textarea preserves the user's edits
- [ ] Send confirmation appears and matches brand tone
- [ ] Memo page is written, proofread, and well-typeset
- [ ] Visual fidelity to The Relationship Company's brand is high (side-by-side comparison passes)
- [ ] Mobile layout works at 380px
- [ ] No console errors
- [ ] Lighthouse performance >90 on desktop
- [ ] Source code is clean, README explains the project, one-line deploy instructions included
