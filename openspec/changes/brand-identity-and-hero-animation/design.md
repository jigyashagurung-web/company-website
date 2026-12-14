# Design

## Context

The current home page (`src/pages/index.astro`) imports multiple section components creating a content-heavy page. The goal is to replace this with an ultra-minimal landing page. See proposal.md for motivation.

Current home page structure:
```
Hero → Industries → About → Services → CipSection → MissionVision → WhyUs → Contact
```

New landing page structure:
```
Header → Hero (full viewport: tagline + animated code + CTA) → Footer
```

The site uses Astro with no client-side framework. Animation must work with vanilla JS/CSS.

## Goals / Non-Goals

**Goals:**
- Create an elegant, minimal landing page that fills the viewport
- Implement typewriter animation using vanilla JS
- Maintain navigation to existing detailed pages (Services, Industries, etc.)
- Reuse existing design tokens (colors, fonts, spacing) for consistency

**Non-Goals:**
- Redesigning other pages (Services, Industries pages remain as-is)
- Adding new dependencies or frameworks
- Complex scroll-based animations beyond the code typewriter
- Dark mode (can be added later)

## Decisions

### 1. Page structure: New minimal index, preserve existing sections

**Choice**: Rewrite `index.astro` as the minimal landing page. Existing section components remain available for potential future use or dedicated pages.

**Rationale**: Clean separation. The landing page is a distinct design, not a modification of the busy home page.

### 2. Layout approach: CSS Grid with viewport units

**Choice**: Use `min-height: 100vh` with CSS Grid for vertical centering.

```css
.landing {
  min-height: 100vh;
  display: grid;
  grid-template-rows: auto 1fr auto; /* header, main, footer */
}

.landing__hero {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: clamp(2rem, 8vw, 6rem);
}
```

**Rationale**: Native CSS, no JS layout. `clamp()` provides fluid spacing. Grid ensures footer stays at bottom even if content is short.

### 3. Code block styling: Dark block on light page

**Choice**: Keep the existing `.hv__code` dark styling (navy background, syntax colors) but make it larger and centered.

**Rationale**: Creates focal contrast. The dark code block draws the eye against the light page background.

### 4. Animation implementation: Vanilla JS with pre-highlighted snippets

**Choice**: Store snippets as objects with both plain text (for typing) and highlighted HTML (for final display).

```typescript
interface Snippet {
  lines: string[];        // Plain text lines for typing
  highlighted: string;    // Pre-formatted HTML with syntax spans
}

const snippets: Snippet[] = [
  {
    lines: [
      'const success = int(1);',
      'await deploy(success);',
      '',
      '// your project, shipped'
    ],
    highlighted: `<span class="k">const</span> success = <span class="f">int</span>(<span class="n">1</span>);
<span class="k">await</span> <span class="f">deploy</span>(success);

<span class="c">// your project, shipped</span>`
  },
  // ... more snippets
];
```

**Animation flow**:
1. Type plain text character by character
2. When snippet completes, swap innerHTML to highlighted version
3. Pause 3 seconds
4. Clear and start next snippet

**Rationale**: Typing highlighted HTML character-by-character would break mid-tag. Typing plain then swapping gives clean animation with proper highlighting at rest.

### 5. Cursor: CSS pseudo-element with blink animation

**Choice**: Append a `<span class="cursor">` that uses CSS animation.

```css
.cursor::after {
  content: '│';
  animation: blink 1s step-end infinite;
}

@keyframes blink {
  50% { opacity: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .cursor::after { animation: none; }
}
```

**Rationale**: Pure CSS, respects reduced motion automatically.

### 6. Reduced motion: Show first snippet statically

**Choice**: Check `prefers-reduced-motion` in JS. If enabled, immediately show the first snippet's highlighted HTML without animation.

```javascript
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  codeBlock.innerHTML = snippets[0].highlighted;
  return; // Skip animation setup
}
```

### 7. Header/Footer: Minimal variants using existing components

**Choice**: Modify existing Header and Footer components to accept a `minimal` prop, or create `HeaderMinimal.astro` / `FooterMinimal.astro`.

**Recommendation**: Prop-based variant to avoid duplication:
```astro
<Header minimal />
<Footer minimal />
```

**Rationale**: Keeps components DRY. The minimal variant hides extra content via CSS or conditional rendering.

## Risks / Trade-offs

| Risk | Mitigation |
|------|------------|
| Mobile viewport height issues (browser chrome) | Use `100dvh` (dynamic viewport height) with `100vh` fallback |
| Animation timing feels off | Make timing configurable; test on multiple devices |
| Loss of SEO content from removed sections | Ensure Services/Industries/About pages are well-linked and indexed |
| Users miss detailed content | Clear navigation in header; consider subtle scroll indicator |

## Suggested Code Snippets

Three snippets that reinforce the brand and technical identity:

```javascript
// Snippet 1: Brand showcase
const success = int(1);
await deploy(success);

// your project, shipped

// Snippet 2: What we build
const app = await build({
  client: "you",
  quality: "production"
});

// Snippet 3: Our approach
export default {
  plan: "carefully",
  ship: "reliably",
  support: "always"
};
```
