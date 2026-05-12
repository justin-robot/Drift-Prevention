# Dependencies

## Core Framework

| Package | Version | Purpose |
|---------|---------|---------|
| `next` | ^15.x | App Router framework |
| `react` | ^19.x | UI library (bundled with Next.js 15) |
| `react-dom` | ^19.x | React DOM renderer |
| `typescript` | ^5.x | Type safety |

## Styling

| Package | Version | Purpose |
|---------|---------|---------|
| `tailwindcss` | ^4.x | Utility-first CSS |
| `@tailwindcss/postcss` | ^4.x | PostCSS plugin for Tailwind |

## Animations

| Package | Version | Purpose |
|---------|---------|---------|
| `framer-motion` | ^12.x | State transitions and animations |

## AI Integration

| Package | Version | Purpose |
|---------|---------|---------|
| `@anthropic-ai/sdk` | ^0.39.x | Claude API for reach-out message generation |

## Dev Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `@types/node` | ^20.x | Node.js type definitions |
| `@types/react` | ^19.x | React type definitions |
| `@types/react-dom` | ^19.x | React DOM type definitions |

## Fonts (via `next/font`)

- **Playfair Display** — Didone-style serif for wordmark/headers
- **Inter** — Clean sans-serif for body text

No separate package needed; use `next/font/google`.

## Environment Variables

| Variable | Purpose |
|----------|---------|
| `ANTHROPIC_API_KEY` | API key for Claude Sonnet calls |

## Quick Setup

```bash
# Create Next.js project
npx create-next-app@latest . --typescript --tailwind --app --src-dir=false

# Install additional dependencies
npm install framer-motion @anthropic-ai/sdk

# Create .env.local
echo "ANTHROPIC_API_KEY=your_key_here" > .env.local
```
