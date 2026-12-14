# Tasks

## 1. Brand Identity Setup

- [x] 1.1 Update `src/config/site.ts` with company name `int(1)`, legal name `int(1) Pvt. Ltd.`, and updated SEO text; verify by checking the file contains no `[Company Name]` placeholders
- [x] 1.2 Update `defaultTitle` and `defaultDescription` in site.ts to reference `int(1)`; verify by running `grep -r "Company Name" src/` returns no matches

## 2. Header and Footer Minimal Variants

- [x] 2.1 Add `minimal` prop to `src/components/Header.astro` that renders simplified navigation (logo + Services, About, Contact links only); verify by importing with `<Header minimal />` and confirming reduced markup in browser dev tools
- [x] 2.2 Add `minimal` prop to `src/components/Footer.astro` that renders only copyright and social links; verify by importing with `<Footer minimal />` and confirming footer contains no redundant navigation

## 3. Landing Page Layout

- [x] 3.1 Rewrite `src/pages/index.astro` as minimal landing page with CSS Grid layout (`grid-template-rows: auto 1fr auto`) and `min-height: 100dvh` with `100vh` fallback; verify page fills viewport and content is vertically centered
- [x] 3.2 Add hero section with centered tagline ("Software that speaks for itself." or similar), code block container, and single CTA button; verify content is horizontally centered and occupies max 60% viewport width on desktop
- [x] 3.3 Add primary CTA button styled consistently with existing `.btn--primary`; verify button links to contact section and has proper hover states
- [x] 3.4 Verify responsive layout: on mobile (<768px) content stacks vertically, code block scales with padding, no horizontal scroll

## 4. Typewriter Animation

- [x] 4.1 Create code snippets data structure with plain text lines and pre-highlighted HTML for 3 snippets (brand showcase, what we build, our approach); verify each snippet has matching plain and highlighted versions
- [x] 4.2 Implement typewriter animation script that types characters at 40-50ms intervals; verify characters appear sequentially when animation runs
- [x] 4.3 Add blinking cursor using CSS `::after` pseudo-element with `animation: blink 1s step-end infinite`; verify cursor is visible at typing position and blinks when paused
- [x] 4.4 Implement snippet cycling: after typing completes, pause 3 seconds, clear, type next snippet, loop to first after last; verify animation cycles through all snippets continuously
- [x] 4.5 Swap plain text to highlighted HTML when each snippet completes typing; verify syntax highlighting appears (keywords blue, functions accent color, comments gray)
- [x] 4.6 Add reduced motion support: check `prefers-reduced-motion`, show first highlighted snippet statically if enabled; verify by enabling reduced motion in system settings and confirming no animation occurs

## 5. Final Verification

- [ ] 5.1 Test full page on desktop (1440px+): verify full viewport height, centered content, animation running, navigation working
- [ ] 5.2 Test full page on tablet (768px-1024px): verify layout adapts, code block readable, CTA accessible
- [ ] 5.3 Test full page on mobile (375px): verify no horizontal scroll, content readable, animation performs smoothly
- [ ] 5.4 Verify existing pages still work: `/services/[slug]`, `/industries/[slug]` pages load correctly and navigation from landing page reaches them

## Workflow follow-up

- Archive the change after review and verification is complete.
- After archive, verify the main specs at `openspec/specs/landing-page/` and `openspec/specs/hero-code-animation/` are created correctly.
