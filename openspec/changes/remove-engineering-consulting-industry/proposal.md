# Proposal

## Why

The "Engineering & Consulting" industry is being removed from the website to focus on 5 core industries that better represent the company's current service offerings. This simplifies the industries section and removes content that isn't a current priority.

## What Changes

- Remove "Engineering & Consulting" (IND/02) from the industries data
- Renumber remaining industries sequentially (IND/01 through IND/05)
- Homepage Industries section will auto-update (pulls from data)
- Footer Industries column will auto-update (pulls from data)
- The `/industries/engineering-and-consulting` page will no longer exist

## Capabilities

### New Capabilities

None — this is a content change, not a behavior change.

### Modified Capabilities

None — no spec-level behavior is changing.

## Impact

- **Data file**: `src/data/industries.ts` — remove one entry, renumber others
- **Routes**: `/industries/engineering-and-consulting` will return 404
- **SEO**: Any external links to that industry page will break (unlikely given site is new)
