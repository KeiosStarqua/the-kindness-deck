---
title: Transfer Stitch Mockups into Next.js App
type: feat
status: completed
date: 2026-06-17
---

# Transfer Stitch Mockups into Next.js App

## Summary

Replace the create-next-app boilerplate with the three Stitch reference screens (daily home, deed detail, kindness journal) as production Next.js App Router pages. Establish the Mindful Action System design foundation in `app/globals.css` and shared layout/components, then wire routes and static seed data so navigation and visual fidelity match `stitch_positive_deed_deck/` while honoring root `DESIGN.md` as the token authority.

---

## Problem Frame

The Kindness Deck has polished Stitch HTML mockups and a binding `DESIGN.md`, but the Next.js app still ships the default Geist/zinc landing page with no routes, components, Vietnamese copy, or design tokens. Users cannot experience the product concept in the running app.

---

## Requirements

- R1. **Visual fidelity:** Home, deed detail, and journal screens match their Stitch `code.html` layouts and `screen.png` references within the constraints of React/Next.js (spacing, typography, colors, card-centric layout, tactile effects).
- R2. **Design contract:** Colors, typography, spacing, elevation, and component specs come from root `DESIGN.md`; Stitch HTML is the layout reference, not an override for ad-hoc tokens.
- R3. **Three navigable routes:** `/` (daily draw), `/deed/[id]` (card detail), `/journal` (history) with working links between them per the implied Stitch flow.
- R4. **Vietnamese UX:** `lang="vi"`, preserved diacritics, sentence-case headings per `AGENTS.md`.
- R5. **Shared shell:** TopAppBar and mobile BottomNav on home and journal; minimal back-only chrome on detail (nav suppressed per Stitch guidelines).
- R6. **Seed content:** Static deed and history data extracted from Stitch HTML, typed and reusable across pages.
- R7. **Key interactions:** Draw card → detail navigation; back button; journal category filter (client-side on static data); complete-button confetti on detail.
- R8. **Verification:** `bun run lint` and `bun run build` pass before closeout.

---

## Scope Boundaries

- No backend, database, auth, or persistent user state (streak/points remain static display values from mockups).
- No Collection or Impact screens — bottom-nav tabs render as disabled or `href`-less placeholders with `aria-disabled` (visual parity only).
- No real share-to-story behavior — share button is presentational (optional `navigator.share` stub deferred).
- No dark-mode polish beyond token readiness; mockups include `dark:` classes but v1 targets light-mode fidelity first.
- No automated test harness setup in this plan — visual QA against `screen.png` plus lint/build.
- `stitch_positive_deed_deck/` remains reference-only; do not import HTML at runtime.

### Deferred to Follow-Up Work

- **Collection & Impact routes:** New pages when product spec exists.
- **Persistence:** localStorage or API for completed deeds, streak, points, garden level.
- **Automated tests:** Vitest/Playwright after harness decision.
- **Asset localization:** Download Google-hosted illustration URLs to `public/` for offline builds.
- **Work category color reconciliation:** Align history cards with `DESIGN.md` Work yellow (`#FFB703`) if design review prefers semantic consistency over Stitch `surface-tint` green.

---

## Context & Research

### Relevant Code and Patterns

- `app/layout.tsx` — root shell; replace Geist with Quicksand + Nunito Sans, set `lang="vi"`, update metadata.
- `app/globals.css` — Tailwind v4 `@theme inline` extension point; currently only `--background` / `--foreground`.
- `app/page.tsx` — replace boilerplate with daily home.
- `DESIGN.md` — YAML frontmatter tokens + Tactile Minimalism component specs.
- `stitch_positive_deed_deck/trang_ch_r_t_b_i_daily/code.html` — home deck, blobs, float animations, CTA.
- `stitch_positive_deed_deck/chi_ti_t_l_b_i_lan_t_a_t_t/code.html` — deed card, quote, confetti JS.
- `stitch_positive_deed_deck/nh_t_k_t_t_h_nh_tr_nh_c_a_b_n/code.html` — garden tracker, filters, history grid.
- `AGENTS.md` — UI workflow: `DESIGN.md` → mockups → `app/`; verification via lint + build.
- `package.json` — Next 16.2.9, React 19.2.4, Tailwind 4.3.1, Bun.

### Institutional Learnings

- No `docs/solutions/` entries in this repo.

### External References

- `node_modules/next/dist/docs/` — Next.js 16 App Router, `next/font`, `next/image`, dynamic routes.
- Google Material Symbols Outlined — icon font used in all Stitch screens.

---

## Key Technical Decisions

- **Token source of truth:** Map `DESIGN.md` YAML into `app/globals.css` `@theme` once; components consume Tailwind utilities (`bg-surface`, `text-primary`, `px-gutter`, `text-headline-lg`) instead of copying per-page Tailwind config from Stitch HTML.
- **Category model:** Canonical enum `ban_than | nguoi_than | cong_dong | cong_viec` maps to M3 tokens used in Stitch (`primary`, `secondary`, `tertiary`, `surface-tint`) with Vietnamese display labels from mockups (Bản thân, Người thân, Cộng đồng, Công việc).
- **Routing shape:** `app/page.tsx` (home), `app/deed/[id]/page.tsx` (detail), `app/journal/page.tsx` (history). Detail uses a route-level layout or conditional shell to suppress bottom nav.
- **Server vs client split:** Pages and static markup as Server Components; `'use client'` only for `CardDeck` hover group, `CompleteButton` confetti, `CategoryFilterBar`, and bottom-nav active states if needed.
- **Draw flow:** Clicking deck area or “Rút bài ngay” navigates to `/deed/[id]` using a deterministic daily pick (e.g., hash of date → deed id) so refreshes stay stable without persistence.
- **Images:** Configure `images.remotePatterns` in `next.config.ts` for `lh3.googleusercontent.com`; use `next/image` with Stitch URLs in v1 (localization deferred).
- **Grain/animation CSS:** Consolidate `.noise-bg`, `.bg-grain`, `.grain-overlay` into `app/globals.css` utility classes per `DESIGN.md` grain guidance (3–5% opacity).
- **Icons:** Load Material Symbols via `next/font` link in layout or self-hosted subset in `app/layout.tsx` head; wrap in `components/ui/Icon.tsx` for consistent `font-variation-settings`.

---

## Open Questions

### Resolved During Planning

- **Which screens to implement?** All three Stitch screens in scope; Collection/Impact deferred.
- **Data strategy?** Static seed in `lib/data/` for v1.
- **DESIGN.md vs Stitch token drift?** `DESIGN.md` wins for system definition; Stitch HTML wins for layout and per-screen class usage. Work category uses Stitch `surface-tint` in history for fidelity; note in deferred follow-up.

### Deferred to Implementation

- **Exact daily-draw algorithm:** Date-hash vs random — implementer picks simplest stable approach.
- **Filter “Tất cả” empty state:** Show hidden empty-state section only when filtered list is empty (execution-time wiring).

---

## Output Structure

```
app/
  layout.tsx                 # fonts, lang vi, Material Symbols, metadata
  globals.css                # DESIGN.md tokens + tactile utilities
  page.tsx                   # daily home
  deed/
    [id]/
      page.tsx               # card detail
      layout.tsx             # optional: minimal chrome
  journal/
    page.tsx                 # kindness journal
components/
  layout/
    AppShell.tsx
    TopAppBar.tsx
    BottomNav.tsx
    BlobBackground.tsx
    MinimalHeader.tsx
  deed/
    DailyHero.tsx
    CardDeck.tsx
    DrawCardButton.tsx
    DeedCard.tsx
    DeedCardActions.tsx
    QuoteBlock.tsx
    GardenTracker.tsx
    HistoryCard.tsx
    HistoryGrid.tsx
    CategoryFilterBar.tsx
    EmptyHistory.tsx
  ui/
    Icon.tsx
    Button.tsx
    CategoryBadge.tsx
    StatChip.tsx
lib/
  types/
    deed.ts
  data/
    deeds.ts
    journal.ts
  categories.ts
  utils/
    daily-deed.ts
```

---

## High-Level Technical Design

> *Directional guidance for review, not implementation specification.*

```mermaid
flowchart TD
  Home["/ Daily Home"]
  Detail["/deed/:id Detail"]
  Journal["/journal History"]

  Home -->|"draw CTA / deck click"| Detail
  Detail -->|"back"| Home
  Home -->|"History nav"| Journal
  Journal -->|"Home nav"| Home
  Journal -->|"history card click"| Detail
  Journal -->|"empty CTA"| Home

  subgraph data [Static lib/data]
    Deeds["deeds.ts"]
    Journal["journal.ts"]
  end

  Home --> Deeds
  Detail --> Deeds
  Journal --> Journal
```

---

## Implementation Units

### U1. Design token foundation

**Goal:** Replace boilerplate theme with Mindful Action System tokens from `DESIGN.md`.

**Requirements:** R2, R8

**Dependencies:** None

**Files:**
- Modify: `app/globals.css`
- Modify: `app/layout.tsx`
- Modify: `next.config.ts` (image remote patterns)

**Approach:**
- Parse `DESIGN.md` frontmatter colors, spacing, radii, typography into `@theme inline`.
- Add utility classes: `noise-bg`, `bg-grain`, `grain-overlay`, `blob-bg`, `card-shadow`, `shadow-level-2/3`, `hover-lift`, `btn-lift`, float keyframes.
- Swap Geist for `Quicksand` + `Nunito Sans` via `next/font/google`.
- Set `lang="vi"`, metadata title/description in Vietnamese.
- Add Material Symbols stylesheet link.

**Patterns to follow:**
- `DESIGN.md` Colors, Typography, Elevation, Shapes sections
- Stitch tailwind config values in `stitch_positive_deed_deck/*/code.html` (verify hex alignment)

**Test scenarios:**
- Happy path: `bun run build` compiles with new theme tokens referenced in a smoke class list.
- Edge case: Vietnamese characters render with correct font fallbacks in layout.
- Integration: `next/image` accepts remote Google illustration URLs after `remotePatterns` config.

**Verification:**
- `globals.css` exposes all category-relevant color tokens and typography roles used in mockups.
- Root layout no longer references Geist.

---

### U2. Domain types and seed data

**Goal:** Extract embedded Stitch content into typed, shared data modules.

**Requirements:** R6

**Dependencies:** U1 (category token mapping)

**Files:**
- Create: `lib/types/deed.ts`
- Create: `lib/categories.ts`
- Create: `lib/data/deeds.ts`
- Create: `lib/data/journal.ts`
- Create: `lib/utils/daily-deed.ts`
- Test: none (no test harness; logic verified via type-check and manual flows)

**Approach:**
- Define `Deed`, `JournalEntry`, `Category` types.
- Seed detail card: “Mỉm cười với người giữ xe” with quote and illustration URL from Stitch.
- Seed five journal entries with dates, titles, categories, icons from history HTML.
- `getDailyDeedId(date)` returns stable id for draw flow.

**Patterns to follow:**
- Category color mapping from journal audit (primary/secondary/tertiary/surface-tint)

**Test scenarios:**
- Happy path: `getDailyDeedId` returns same id for same calendar day.
- Edge case: Unknown deed id returns `notFound()` at route level (deferred to U5).
- Happy path: All journal entries have valid `category` enum values.

**Verification:**
- `lib/data/deeds.ts` exports at least one full detail deed matching Stitch copy verbatim.
- `lib/data/journal.ts` exports five entries matching history grid content.

---

### U3. Shared layout and UI primitives

**Goal:** Reusable shell and atoms used across all three screens.

**Requirements:** R4, R5

**Dependencies:** U1

**Files:**
- Create: `components/ui/Icon.tsx`
- Create: `components/ui/Button.tsx`
- Create: `components/ui/CategoryBadge.tsx`
- Create: `components/ui/StatChip.tsx`
- Create: `components/layout/TopAppBar.tsx`
- Create: `components/layout/BottomNav.tsx`
- Create: `components/layout/AppShell.tsx`
- Create: `components/layout/BlobBackground.tsx`
- Create: `components/layout/MinimalHeader.tsx`
- Test: none

**Approach:**
- `TopAppBar`: title, desktop nav (Home/History), streak + points chips — props for `activeNav: 'home' | 'journal'`.
- `BottomNav`: four tabs; Collection/Impact disabled with `aria-disabled`; Daily/History link to `/` and `/journal`.
- `AppShell`: TopAppBar + children + optional BottomNav + optional BlobBackground.
- `MinimalHeader`: back `Link` to `/` or `router.back()`.

**Patterns to follow:**
- `stitch_positive_deed_deck/trang_ch_r_t_b_i_daily/code.html` header/nav markup
- `stitch_positive_deed_deck/nh_t_k_t_t_h_nh_tr_nh_c_a_b_n/code.html` header variant with `favorite` icon

**Test scenarios:**
- Happy path: TopAppBar highlights Home on `/` and History on `/journal`.
- Happy path: BottomNav shows Daily active on `/`, History active on `/journal`.
- Edge case: Collection/Impact tabs are not navigable and expose accessible disabled state.
- Integration: AppShell renders children between fixed header offset (`pt-[88px]`) and bottom nav padding on mobile.

**Verification:**
- Shared components render without `'use client'` unless interaction requires it.

---

### U4. Daily home page

**Goal:** Implement Screen 1 — deck draw landing at `/`.

**Requirements:** R1, R3, R7

**Dependencies:** U2, U3

**Files:**
- Modify: `app/page.tsx`
- Create: `components/deed/DailyHero.tsx`
- Create: `components/deed/CardDeck.tsx`
- Create: `components/deed/DrawCardButton.tsx`
- Test: none

**Approach:**
- Compose `AppShell` with `BlobBackground`, `DailyHero`, stacked `CardDeck`, `DrawCardButton`.
- Port float animations, hover lift on top card, sparkle icons on group hover.
- Wire deck click and CTA to `Link` `/deed/{dailyId}` via `getDailyDeedId`.
- Use `next/image` or `background-image` for card-back illustrations.

**Patterns to follow:**
- `stitch_positive_deed_deck/trang_ch_r_t_b_i_daily/code.html`
- `stitch_positive_deed_deck/trang_ch_r_t_b_i_daily/screen.png` for visual QA

**Test scenarios:**
- Happy path: `/` displays hero copy “Một hành động nhỏ…” and deck stack.
- Happy path: Clicking “Rút bài ngay” navigates to `/deed/[id]`.
- Happy path: Clicking deck area navigates to same daily deed.
- Edge case: Page is usable at 375px width with bottom nav visible and content not clipped.

**Verification:**
- Home page replaces all create-next-app boilerplate content.

---

### U5. Deed detail page

**Goal:** Implement Screen 2 — single card reveal at `/deed/[id]`.

**Requirements:** R1, R3, R5, R7

**Dependencies:** U2, U3

**Files:**
- Create: `app/deed/[id]/page.tsx`
- Create: `app/deed/[id]/layout.tsx` (optional minimal wrapper)
- Create: `components/deed/DeedCard.tsx`
- Create: `components/deed/QuoteBlock.tsx`
- Create: `components/deed/DeedCardActions.tsx`
- Test: none

**Approach:**
- `generateStaticParams` from deed ids (static export friendly).
- `notFound()` for unknown ids.
- `DeedCard`: category ribbon, icon, illustration, title, description, optional quote.
- `DeedCardActions`: client component with complete confetti (port Stitch Web Animations API logic) and share button (presentational).
- Organic gradient page background; no bottom nav.

**Patterns to follow:**
- `stitch_positive_deed_deck/chi_ti_t_l_b_i_lan_t_a_t_t/code.html`
- `DESIGN.md` Deed Cards component spec

**Test scenarios:**
- Happy path: `/deed/community-smile` (or seeded id) shows Community deed with Mark Twain quote.
- Happy path: Back button returns to previous page or `/`.
- Happy path: Complete button triggers confetti particles without layout shift.
- Error path: Invalid id shows Next.js 404.

**Verification:**
- Detail page matches Stitch card structure: ribbon, figure, title, body, quote block, two action buttons.

---

### U6. Kindness journal page

**Goal:** Implement Screen 3 — history and garden tracker at `/journal`.

**Requirements:** R1, R3, R7

**Dependencies:** U2, U3

**Files:**
- Create: `app/journal/page.tsx`
- Create: `components/deed/GardenTracker.tsx`
- Create: `components/deed/CategoryFilterBar.tsx`
- Create: `components/deed/HistoryCard.tsx`
- Create: `components/deed/HistoryGrid.tsx`
- Create: `components/deed/EmptyHistory.tsx`
- Test: none

**Approach:**
- Page header “Nhật ký Tử tế” + subtitle.
- `GardenTracker` with plant image, level badge “Cây đang vươn mầm (Mức 2)”.
- Client `CategoryFilterBar` filters `journal.ts` entries.
- `HistoryGrid` maps to `HistoryCard` linking to `/deed/[id]`.
- Show `EmptyHistory` when filter yields zero results.

**Patterns to follow:**
- `stitch_positive_deed_deck/nh_t_k_t_t_h_nh_tr_nh_c_a_b_n/code.html`
- Sticky filter bar with backdrop blur

**Test scenarios:**
- Happy path: `/journal` shows garden section and five history cards.
- Happy path: Filter “Cộng đồng” shows only community entry.
- Happy path: Filter “Tất cả” shows all entries.
- Happy path: Clicking history card opens matching deed detail.
- Edge case: Filter with no matches shows empty state with “Rút thẻ mới” linking to `/`.

**Verification:**
- History grid responsive: 1 col mobile, 2 sm, 3 lg per Stitch.

---

### U7. Closeout, DOX, and verification

**Goal:** Document the new `app/` boundary and confirm production build.

**Requirements:** R8

**Dependencies:** U4, U5, U6

**Files:**
- Create: `app/AGENTS.md` (if durable boundary warranted)
- Modify: root `AGENTS.md` Child DOX Index if needed

**Approach:**
- Run `bun run lint` and `bun run build`.
- Visual QA: compare `/`, `/deed/[id]`, `/journal` against corresponding `screen.png` files.
- Add `app/AGENTS.md` with Purpose, routes, component ownership, verification commands.

**Test scenarios:**
- Integration: Full navigation flow Home → Detail → Back → Journal → Detail → Home completes without errors.
- Integration: `bun run lint` exits 0.
- Integration: `bun run build` exits 0 with static params for deed routes.

**Verification:**
- AGENTS.md DOX chain updated per meaningful structural change.
- No absolute-path references in new docs.

---

## System-Wide Impact

- **Interaction graph:** All pages share layout tokens and navigation; detail page is the only route without full shell.
- **Error propagation:** Missing deed ids surface Next.js `notFound()`; no API errors in v1.
- **State lifecycle risks:** Filter state is ephemeral (client-only); no partial-write concerns.
- **API surface parity:** N/A — no backend.
- **Integration coverage:** Cross-route navigation and image loading require manual browser verification.
- **Unchanged invariants:** `stitch_positive_deed_deck/` reference assets remain untouched; `DESIGN.md` contract unchanged.

---

## Risks & Dependencies

| Risk | Mitigation |
|------|------------|
| Stitch HTML uses CDN Tailwind v3 config patterns incompatible with Tailwind v4 | Map tokens to `@theme` once; port class names, not config JS |
| External Google image URLs blocked or slow | `remotePatterns` in `next.config.ts`; defer local asset download |
| Material Symbols FOUT/layout shift | Preload icon font in layout; consistent icon wrapper sizing |
| Category color drift (Work yellow vs surface-tint) | Document decision; match Stitch for v1 fidelity |
| No automated visual regression | Manual `screen.png` comparison checklist in U7 |

---

## Documentation / Operational Notes

- Update root `AGENTS.md` Child DOX Index to note `app/AGENTS.md` when created.
- `app/AGENTS.md` should document route map and component folders.
- Vietnamese copy should not be “improved” during port — match Stitch verbatim unless typo fixes are intentional.

---

## Sources & References

- Design contract: `DESIGN.md`
- Mockup HTML: `stitch_positive_deed_deck/trang_ch_r_t_b_i_daily/code.html`, `stitch_positive_deed_deck/chi_ti_t_l_b_i_lan_t_a_t_t/code.html`, `stitch_positive_deed_deck/nh_t_k_t_t_h_nh_tr_nh_c_a_b_n/code.html`
- Visual QA PNGs: `stitch_positive_deed_deck/*/screen.png`
- Project contract: `AGENTS.md`
- Stack: `package.json`, `tsconfig.json`, `next.config.ts`