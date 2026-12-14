# Spec Delta

## Purpose

Displays an animated code-typing effect in the hero section that cycles through code snippets, reinforcing the company's technical identity and creating visual interest on the landing page.

## ADDED Requirements

### Requirement: Typewriter animation displays code character by character
The hero code block SHALL display code using a typewriter effect, rendering characters sequentially to simulate live typing.

#### Scenario: Code appears character by character
- **WHEN** the hero section loads
- **THEN** code characters appear one at a time with a visible typing cadence

#### Scenario: Typing speed is readable
- **WHEN** code is being typed
- **THEN** characters appear at a pace slow enough to read (approximately 30-60ms per character)

### Requirement: Blinking cursor indicates typing position
The animation SHALL display a blinking cursor at the current typing position.

#### Scenario: Cursor visible during typing
- **WHEN** code is being typed
- **THEN** a cursor character is visible at the end of the current text

#### Scenario: Cursor blinks when paused
- **WHEN** typing completes and the snippet is displayed
- **THEN** the cursor blinks at a steady interval (approximately 500-800ms)

### Requirement: Animation cycles through multiple code snippets
The animation SHALL rotate through a set of code snippets in sequence, creating a carousel effect.

#### Scenario: Transition to next snippet
- **WHEN** a snippet finishes typing and the display pause completes
- **THEN** the display clears and begins typing the next snippet

#### Scenario: Loop back to first snippet
- **WHEN** the last snippet in the set completes
- **THEN** the animation returns to the first snippet and continues cycling

#### Scenario: Pause between snippets
- **WHEN** a snippet finishes typing
- **THEN** the complete snippet remains visible for 2-4 seconds before transitioning

### Requirement: Animation respects reduced motion preferences
The animation SHALL honor the user's reduced motion preference.

#### Scenario: Reduced motion enabled
- **GIVEN** the user has enabled "prefers-reduced-motion" in their system settings
- **WHEN** the hero section loads
- **THEN** the first code snippet is displayed immediately without animation

### Requirement: Code snippets have syntax highlighting
Displayed code SHALL use syntax highlighting to distinguish keywords, strings, functions, and comments.

#### Scenario: Keywords highlighted
- **WHEN** code containing language keywords (const, function, await) is displayed
- **THEN** keywords are visually distinct from other text

#### Scenario: Strings highlighted
- **WHEN** code containing string literals is displayed
- **THEN** strings are visually distinct from other text
