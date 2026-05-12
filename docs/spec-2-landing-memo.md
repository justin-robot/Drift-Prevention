# Spec 2: Landing Page & Memo Page

**Owner:** Agent 2
**Dependencies:** Spec 1 (Foundation) must be complete
**Outputs:** `/app/page.tsx`, `/app/memo/page.tsx`

---

## Progress Checklist

Mark items with `[x]` when complete.

### Blocked By
- [x] Spec 1: **FOUNDATION COMPLETE** checked off

### Landing Page (`/app/page.tsx`)
- [x] File created
- [x] Wordmark component imported and rendered
- [x] "Date Drop" subhead rendered
- [x] Framing paragraph written
- [x] Primary CTA "Open the check-in" links to `/checkin`
- [x] Secondary link "Read the memo" links to `/memo`
- [x] Footer with name and GitHub link
- [x] Centered layout (max-w-640px)
- [x] Mobile responsive (tested at 380px)

### Memo Page (`/app/memo/page.tsx`)
- [x] File created
- [x] Back link "← Back to demo" links to `/`
- [x] Title rendered with proper typography
- [x] Section: "The Problem" written (2 paragraphs)
- [x] Section: "The Constraint" written (1 paragraph)
- [x] Section: "Why Three Options" — merged into "The Design" section
- [x] Section: "The Design" written (reach-out assist details)
- [x] Section: "The Byproduct" written (training data)
- [x] Section: "Where This Leads" written (beyond romantic matches)
- [x] Signoff with name
- [x] Proper typographic hierarchy (serif headers, sans body)
- [x] Mobile responsive (tested at 380px)
- [x] ~600 words total

### Verification
- [x] Both pages render without console errors
- [x] All links work correctly
- [x] Brand styling matches spec (warm, editorial feel)
- [x] Content is proofread
- [ ] Lighthouse performance >90 on desktop

### Ready Signal
- [x] **LANDING & MEMO COMPLETE**

---

## Scope

Build the two static content pages: the landing page and the memo page. These are standalone routes with no complex state — just well-typeset content matching the brand.

---

## Files to Create

### 1. `/app/page.tsx` — Landing Page

**Layout:**
- Centered column, max-width 640px
- Generous vertical padding (py-16 or more)
- Vertically centered on viewport (min-h-screen with flex centering)

**Content (top to bottom):**
1. `<Wordmark />` component (import from `@/components/ui/Wordmark`)
2. Subhead: "Date Drop" in serif, smaller than wordmark
3. Spacer
4. Framing paragraph (body text, Inter):
   > "This is a prototype of a longitudinal check-in flow for Date Drop. It captures outcome data at week 5 — when a match has either become something real, fizzled, or drifted — and helps users reconnect when they want to."
5. Spacer
6. Primary CTA button: "Open the check-in" → links to `/checkin`
   - Style: filled background (subtle, not loud), serif text, rounded corners
   - Hover: slight opacity or background shift
7. Secondary link: "Read the memo" → links to `/memo`
   - Style: understated text link with underline on hover
8. Spacer
9. Footer: "Built by [Your Name]" + link to GitHub repo
   - Style: small muted text

**Behavior:**
- No animations required on this page
- Links use Next.js `<Link>` component

---

### 2. `/app/memo/page.tsx` — Memo Page

**Layout:**
- Centered column, max-width 640px
- Generous padding
- Back link at top: "← Back to demo" → links to `/`

**Content:**
Write the memo as if addressed to Henry Weng (CEO of The Relationship Company). ~600 words total. Use proper typographic hierarchy.

**Sections:**

**Title:** "Drift Prevention: A Check-In Flow for Date Drop"

**The Problem**
Two paragraphs:
1. Date Drop's matching model needs outcome data, but that data is likely thin — captured in week 1-2 if at all. The richest signal lives at week 5+, when matches have resolved into something real, fizzled quietly, or drifted apart. That data is invisible.
2. A second problem: matches with real potential sometimes drift because nobody reached out first. Both people are waiting. The gap grows. The connection fades.

**The Constraint**
One paragraph: Interactions happen off-platform — texts, calls, dates. The company can't observe drift directly. Any solution has to route through user self-reflection, not surveillance.

**Why Three Options**
One paragraph: The three-option structure is essential. A binary "going well / not going well" frame doesn't create a path for drift. By naming "drifted, but I'd like to reconnect" as a distinct state, the check-in creates space for users to acknowledge drift without closing the door — and offers help in the same breath.

**The Design**
One paragraph: The drift option triggers a reach-out assist: an AI-generated message, editable, that the user can send. The message is warm, specific (references shared interests from the original match), and low-pressure. It makes the awkward thing easy.

**The Byproduct**
One paragraph: Every response is a training signal. "Still building" and "ran its course" are outcome labels. "Drifted but reconnecting" is a leading indicator of re-engagement. This data feeds back into the matching model — captured at the moment it matters most.

**Where This Leads**
One paragraph: The same pattern applies beyond romantic matches. Friend matches, mentor matches, collaborator matches — all have the same drift dynamic. This flow is a wedge into a broader relationship-tending product line.

**Signoff:**
"— [Your Name]"

**Typography:**
- Section headers: serif, slightly larger, bold
- Body: sans-serif (Inter), 16-17px, line-height 1.6-1.7
- Generous spacing between sections

---

## Acceptance Criteria

- [ ] Landing page renders with correct brand styling
- [ ] Both CTAs work (navigate to /checkin and /memo)
- [ ] Memo page is well-typeset and readable
- [ ] Back link on memo works
- [ ] Mobile layout works at 380px width
- [ ] No console errors

---

## Notes

- Don't create any shared components beyond using `<Wordmark />`
- Keep styling consistent with brand (warm, editorial, restrained)
- Use Tailwind's prose classes sparingly if helpful for memo typography
