<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# DOX framework

- DOX is highly performant AGENTS.md hierarchy installed here
- Agent must follow DOX instructions across any edits

## Core Contract

- AGENTS.md files are binding work contracts for their subtrees
- Work products, source materials, instructions, records, assets, and durable docs must stay understandable from the nearest applicable AGENTS.md plus every parent AGENTS.md above it

## Read Before Editing

1. Read the root AGENTS.md
2. Identify every file or folder you expect to touch
3. Walk from the repository root to each target path
4. Read every AGENTS.md found along each route
5. If a parent AGENTS.md lists a child AGENTS.md whose scope contains the path, read that child and continue from there
6. Use the nearest AGENTS.md as the local contract and parent docs for repo-wide rules
7. If docs conflict, the closer doc controls local work details, but no child doc may weaken DOX

Do not rely on memory. Re-read the applicable DOX chain in the current session before editing.

## Update After Editing

Every meaningful change requires a DOX pass before the task is done.

Update the closest owning AGENTS.md when a change affects:

- purpose, scope, ownership, or responsibilities
- durable structure, contracts, workflows, or operating rules
- required inputs, outputs, permissions, constraints, side effects, or artifacts
- user preferences about behavior, communication, process, organization, or quality
- AGENTS.md creation, deletion, move, rename, or index contents

Update parent docs when parent-level structure, ownership, workflow, or child index changes. Update child docs when parent changes alter local rules. Remove stale or contradictory text immediately. Small edits that do not change behavior or contracts may leave docs unchanged, but the DOX pass still must happen.

## Hierarchy

- Root AGENTS.md is the DOX rail: project-wide instructions, global preferences, durable workflow rules, and the top-level Child DOX Index
- Child AGENTS.md files own domain-specific instructions and their own Child DOX Index
- Each parent explains what its direct children cover and what stays owned by the parent
- The closer a doc is to the work, the more specific and practical it must be

## Child Doc Shape

- Create a child AGENTS.md when a folder becomes a durable boundary with its own purpose, rules, responsibilities, workflow, materials, or quality standards
- Work Guidance must reflect the current standards of the project or user instructions; if there are no specific standards or instructions yet, leave it empty
- Verification must reflect an existing check; if no verification framework exists yet, leave it empty and update it when one exists

Default section order:
- Purpose
- Ownership
- Local Contracts
- Work Guidance
- Verification
- Child DOX Index

## Style

- Keep docs concise, current, and operational
- Document stable contracts, not diary entries
- Put broad rules in parent docs and concrete details in child docs
- Prefer direct bullets with explicit names
- Do not duplicate rules across many files unless each scope needs a local version
- Delete stale notes instead of explaining history
- Trim obvious statements, repeated rules, misplaced detail, and warnings for risks that no longer exist

## Closeout

1. Re-check changed paths against the DOX chain
2. Update nearest owning docs and any affected parents or children
3. Refresh every affected Child DOX Index
4. Remove stale or contradictory text
5. Run existing verification when relevant
6. Report any docs intentionally left unchanged and why

## User Preferences

When the user requests a durable behavior change, record it here or in the relevant child AGENTS.md

## Project

**The Kindness Deck** (Mindful Action System) — a Next.js 16 app for micro-kindness deeds: small, achievable actions that ripple outward. Stack: React 19, Tailwind CSS v4, TypeScript, Bun.

## Design System

All UI, styling, and component work **must** read and follow `DESIGN.md` at the repo root before implementing.

- **DESIGN.md** is the binding design contract: colors, typography (Quicksand + Nunito Sans), spacing, elevation, shapes, and component specs
- Style: **Tactile Minimalism** — paper-like depth, organic blobs, card-centric layout
- Category colors: Nature (emerald), Connections (rose), Community (sky blue), Work (sunny yellow)
- Reference mockups in `stitch_positive_deed_deck/` for screen layouts; implement against `DESIGN.md` tokens, not ad-hoc values
- Vietnamese copy: respect diacritics; use sentence case for headings

Agents building pages, components, or CSS must load `DESIGN.md` first and map tokens to Tailwind theme variables in `app/globals.css`.

## Work Guidance

- Read `node_modules/next/dist/docs/` before Next.js API usage (breaking changes vs training data)
- Run `bun dev` for local dev; `bun run lint` and `bun run build` before closeout
- UI tasks: `DESIGN.md` → `stitch_positive_deed_deck/` mockups → `app/` implementation

## Verification

```bash
bun run lint
bun run build
```

## Child DOX Index

| Path | Scope |
|------|-------|
| `AGENTS.md` (root) | DOX rail, project contract, design system pointer |
| `DESIGN.md` | Design tokens, brand, components — required for all UI work |
| `app/AGENTS.md` | App Router routes, shell, component ownership — see child doc |
| `app/` | Next.js App Router pages and global styles |
| `stitch_positive_deed_deck/` | Stitch HTML/PNG screen references (not production code) |
| `public/` | Static assets |
