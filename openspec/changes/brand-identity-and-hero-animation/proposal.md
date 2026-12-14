# Proposal

## Why

The website uses placeholder text `[Company Name]` and a busy home page with many sections. The company name is **int(1)** — a code-inspired brand that deserves a landing page as elegant as the name. An ultra-minimal design with an animated code-typing effect creates immediate technical credibility and lets the brand speak for itself.

## What Changes

- **New landing page**: Replace the current multi-section home page with an ultra-minimal landing page featuring:
  - Centered headline and animated code block as the focal point
  - Single primary CTA ("Start a Project")
  - Full viewport height, generous whitespace
  - Clean header with navigation to detailed pages
  - Minimal footer with copyright and social links

- **Brand identity**: Replace all `[Company Name]` placeholders with `int(1)` across site config, SEO metadata, and components

- **Content restructure**: Current home page sections (Industries, Services, About, Contact) remain accessible via navigation — the content moves to dedicated pages or becomes nav destinations

- **Hero animation**: Animated typewriter effect that:
  - Types out code line by line with a blinking cursor
  - Cycles through 3-4 code snippets (carousel style)
  - Pauses briefly after completing each snippet before transitioning

## Capabilities

### New Capabilities

- `landing-page`: Ultra-minimal landing page with centered hero, animated code block, single CTA, and full-viewport design. Covers layout, visual hierarchy, and navigation structure.

- `hero-code-animation`: Animated typewriter code display that cycles through code snippets. Covers typing animation behavior, snippet rotation, timing, cursor, and syntax highlighting.

### Modified Capabilities

(none — no existing specs to modify)

## Impact

- **Files changed**:
  - `src/pages/index.astro` — complete rewrite to minimal landing page
  - `src/config/site.ts` — company name, legal name, default SEO text
  - `src/components/visuals/HeroVisual.astro` — replace with animated code component (or new component)
  - `src/components/Header.astro` — may need adjustment for minimal landing variant
  - `src/components/Footer.astro` — may need minimal variant
- **Navigation**: Header nav links to Services, About, Contact pages (existing `/services/[slug]`, `/industries/[slug]` pages remain)
- **Dependencies**: None added — vanilla JS/CSS animation
- **SEO**: Title and meta description reflect actual brand; landing page optimized for first impression
