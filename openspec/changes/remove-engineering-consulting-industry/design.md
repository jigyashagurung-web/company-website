# Design

## Context

The website uses a data-driven architecture where industry content is defined in `src/data/industries.ts`. All UI components (homepage section, footer, detail pages) pull from this single source of truth. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- Remove Engineering & Consulting industry cleanly
- Maintain sequential numbering (IND/01 through IND/05)

**Non-Goals:**
- Redirects for the removed page (site is new, no SEO impact)
- Changes to the Industries component layout

## Decisions

### Single-file edit approach
**Decision:** Edit only `src/data/industries.ts`

**Rationale:** The site architecture already handles this:
- `Industries.astro` iterates over the data array
- `Footer.astro` iterates over the data array
- `/industries/[slug].astro` generates pages from the data

**Alternatives considered:**
- None needed — the data-driven design handles this automatically

### Renumbering strategy
**Decision:** Update `number` field for each remaining industry to maintain IND/01 through IND/05 sequence.

**Rationale:** Consistent numbering looks professional and avoids confusion if numbers skip (IND/01, IND/03, IND/04...).

## Risks / Trade-offs

- **[Broken external links]** → Acceptable; site is new with minimal external linking. No redirect needed.
- **[Lost content]** → The Engineering & Consulting content is preserved in git history if needed later.
