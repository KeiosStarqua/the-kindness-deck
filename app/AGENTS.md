# Purpose

Next.js App Router production UI for The Kindness Deck — three navigable screens ported from Stitch mockups with `DESIGN.md` tokens.

## Ownership

- Routes and page composition under `app/`
- Global theme tokens and tactile utilities in `app/globals.css`
- Root shell in `app/layout.tsx` (fonts, `lang="vi"`, metadata)
- Shared UI lives in `components/`; static seed data in `lib/`

## Local Contracts

### Routes

| Route | Screen | Shell |
|-------|--------|-------|
| `/` | Daily home — deck draw | `AppShell` + blobs + bottom nav |
| `/deed/[id]` | Deed detail — card reveal | `MinimalHeader` only (no bottom nav) |
| `/journal` | Kindness journal — garden + history | `AppShell` + bottom nav |

### Component folders

- `components/layout/` — `AppShell`, `TopAppBar`, `BottomNav`, `BlobBackground`, `MinimalHeader`
- `components/deed/` — screen-specific deed/journal components
- `components/ui/` — `Icon`, `Button`, `CategoryBadge`, `StatChip`

### Data

- `lib/data/deeds.ts` — full deed records for detail pages
- `lib/data/journal.ts` — five history entries
- `lib/utils/daily-deed.ts` — stable date-hash daily draw
- `lib/categories.ts` — category enum → M3 token mapping

### Design

- Token authority: root `DESIGN.md` mapped in `app/globals.css` `@theme inline`
- Layout reference: `stitch_positive_deed_deck/*/code.html` and `screen.png`
- Vietnamese copy matches Stitch verbatim; `lang="vi"` on `<html>`

## Work Guidance

- Read root `AGENTS.md` and `DESIGN.md` before UI edits
- Add `'use client'` only for interactions: deck hover group, confetti, category filter, bottom-nav active states
- Collection/Impact nav tabs stay disabled (`aria-disabled`) until routes exist
- Configure remote images via `next.config.ts` `images.remotePatterns`

## Verification

```bash
bun run lint
bun run build
```

Manual: compare `/`, `/deed/community-smile`, `/journal` against `stitch_positive_deed_deck/*/screen.png`.

## Child DOX Index

| Path | Scope |
|------|-------|
| `app/globals.css` | DESIGN.md → Tailwind v4 theme + tactile utility classes |
| `app/layout.tsx` | Fonts (Quicksand, Nunito Sans), metadata, root shell |
| `app/page.tsx` | Daily home |
| `app/deed/[id]/` | Deed detail |
| `app/journal/` | Kindness journal |