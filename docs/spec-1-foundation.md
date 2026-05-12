# Spec 1: Foundation & Brand System

**Owner:** Agent 1
**Dependencies:** None (this is the foundation)
**Outputs:** Config files, global styles, shared components, mock data

---

## Progress Checklist

Mark items with `[x]` when complete. Other agents depend on these.

### Setup
- [x] Next.js 15 project initialized with App Router
- [x] TypeScript configured
- [x] Tailwind CSS installed and configured (v4, uses @theme inline)
- [x] Framer Motion installed
- [x] `@anthropic-ai/sdk` installed

### Files Created
- [x] `/app/globals.css` — base styles, font imports, brand colors via @theme inline (replaces tailwind.config.ts in v4)
- [x] `/app/layout.tsx` — root layout with fonts and metadata
- [x] `/lib/types.ts` — shared TypeScript types (CheckinState)
- [x] `/lib/mock-match.ts` — mock Sarah profile data + MatchProfile type
- [x] `/components/ui/Wordmark.tsx` — brand wordmark component

### Verification
- [x] `npm run dev` starts without errors
- [x] Brand colors work (`bg-background`, `text-foreground`, etc.)
- [x] Fonts load correctly (Playfair Display, Inter)
- [x] TypeScript compiles without errors

### Documentation
- [ ] `README.md` created with project overview
- [ ] One-line deploy instructions included
- [ ] Link to GitHub repo configured

### Deployment Prep
- [ ] `vercel.json` created (if needed)
- [ ] Environment variables documented for Vercel

### Ready Signal
- [x] **FOUNDATION COMPLETE** — Agents 2, 3, 4 may begin

---

## Scope

Set up the project foundation that all other agents will build on. This includes Next.js configuration, Tailwind theming, fonts, global styles, shared layout, and the mock data file.

---

## Files to Create

### 1. `/tailwind.config.ts`
Configure Tailwind with the brand palette:
- `background`: `#EDECE5` (warm off-white)
- `foreground`: `#1A1A1A` (near-black)
- `muted`: `#666666` (secondary text)
- `accent`: `#8B7355` (dusty terracotta) — use sparingly
- Extend font families: `serif` (Playfair Display), `sans` (Inter)

### 2. `/app/globals.css`
- Import Tailwind layers
- Import Google Fonts (Playfair Display 400/700, Inter 400/500/600)
- Set base styles: background color, antialiased text, selection color
- Define utility classes for brand typography if needed

### 3. `/app/layout.tsx`
- Root layout with `<html>` and `<body>`
- Apply font classes
- Include metadata: title "Date Drop — Check-In", description
- Minimal wrapper — no nav, no footer (pages handle their own layout)

### 4. `/lib/mock-match.ts`
Export a `mockMatch` object:
```typescript
export const mockMatch = {
  userName: "Justin",
  matchName: "Sarah",
  matchDate: "April 6",
  weeksAgo: 5,
  sharedInterests: [
    "Sunday morning farmers markets",
    "Rewatching The Office for the third time",
    "Strong opinions about coffee"
  ]
};
```

### 5. `/lib/types.ts`
Define shared TypeScript types:
```typescript
export type CheckinState =
  | "INITIAL"
  | "STILL_BUILDING"
  | "RAN_COURSE"
  | "DRIFTED"
  | "GENERATING"
  | "EDITING"
  | "SENT";

export interface MatchProfile {
  userName: string;
  matchName: string;
  matchDate: string;
  weeksAgo: number;
  sharedInterests: string[];
}
```

### 6. `/components/ui/Wordmark.tsx`
A reusable brand wordmark component:
- Text: "THE RELATIONSHIP COMPANY"
- Styling: Playfair Display, all caps, tight letter-spacing (`tracking-tight` or `-0.02em`)
- Accept optional `className` prop for sizing variations

---

## Visual Reference

Match The Relationship Company's brand:
- Typography: Didone serif for display, clean sans for body
- Colors: warm, muted, editorial feel
- No heavy shadows, no bright accents

---

## Acceptance Criteria

- [ ] `npm run dev` starts without errors
- [ ] Tailwind classes for brand colors work (`bg-background`, `text-foreground`, etc.)
- [ ] Fonts load correctly (check Network tab)
- [ ] `mockMatch` exports correctly and TypeScript types are valid
- [ ] `<Wordmark />` renders correctly with brand styling

---

## Notes for Other Agents

- Import colors via Tailwind classes, not hardcoded hex values
- Import `mockMatch` from `@/lib/mock-match`
- Import types from `@/lib/types`
- Use `<Wordmark />` for the brand mark in headers/footers
