# Design System — Yet Another Game Theory Notes

Visual contract for `Fu22210/yet-another-game-theory-notes` (academic single-page lecture monograph).

## Ground & Palette
- **Ground:** `#ffffff` in light mode and `#1c1815` in dark mode
- **Primary ink:** `#141414` (headings, primary emphasis)
- **Body ink:** `#262425` (warm-neutral charcoal for long-form math reading)
- **Muted ink:** `#595557` (dates, secondary metadata — WCAG AAA 7.3:1 on white)
- **Hairline rules:** `#e6e3e4` (quiet 1px dividers)
- **Code surface:** `#f7f6f6` with `1px solid #e8e5e6`
- **Accent (chestnut brown):** `#75451f` (hover `#503017`, selection `#f2e7dc`) — used sparingly for the top book-spine bar, chapter markers, active navigation state, and links.

Dark mode uses warm ivory text (`#e6dbd0`) and a lighter chestnut accent (`#e0ad80`). The reader can switch themes on the cover and in the notes. Print uses the light palette.

## Cover and reader

The cover pairs a single title and course introduction with a small payoff matrix. Keep one link to the full lecture playlist beside the reading link. Contents come next, followed by author contact and corrections. In the reader, the headings and contents rail carry the hierarchy. Use numbers for actual parts, chapters, sections and payoffs.

## Typography
- **Primary face:** `Libre Franklin` (weights 400, 500, 600) — strict neo-grotesque for headings, UI, and prose.
- **Code face:** `IBM Plex Mono` (weights 400, 500) — strictly for code blocks and inline identifiers, never for labels or navigation.
- **Math:** KaTeX rendered at build time, on the reading surface of the active theme.
- **Numbering:** Real textbook hierarchy (`Chapter 1`, `1.1`, `1.2`, `Chapter 2`, `2.1`). Never zero-padded decorative `01`/`02` numerals.

## Restraint Rules
- No gradients, shadows, rounded pills, cards, or ornamental graphics. Small icons identify link destinations and the theme switch.
- No ALL-CAPS tracked eyebrows, middle-dot metadata strings, or colored single words/periods in headlines.
- All spacing on a 4px rhythm; body measure constrained to ~66ch (`680px`).
