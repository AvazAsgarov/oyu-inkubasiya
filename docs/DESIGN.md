# Design

## The idea: the next row is yours

The centre's strongest material is real: dated results, named students, products that open in a browser. The site is a **ledger** of those results, and its top row is empty. A visitor types an idea into it, the bulb from the centre's seal lights up, and the row becomes theirs to act on.

Everything on the page belongs to that sentence. If a section or an effect does not, leave it out.

## Building blocks

| Block | Use |
|---|---|
| Ruled rows | Results, programs, posts and partners are rows on a ledger with thin rules, never cards with shadows. Students are a row of large portraits, products share one frame |
| The empty row | In the hero and at the end of the page. It is the main call to action |
| The bulb | Drawn from the seal: a bulb in a hexagonal cube. It lights when somebody writes an idea |
| Photographs | Real events, large, square corners, no filter and no tint. Never hidden or grey until scrolled |
| Big numerals | Places and years, in the same column on every row |

## Colour

| Token | Value | Use |
|---|---|---|
| `--paper` | `#fff` | Page |
| `--mist` | `#e9f0f8` | Quiet band |
| `--seal` | `#0d479b` | The blue of the seal: hero, links, buttons |
| `--deep` | `#082a5e` | Footer and dark bands |
| `--ink` | `#0a1f3f` | Text |
| `--soft` | `#4a5c78` | Secondary text. Lighter inside the blue bands |
| `--rule` | `--ink` at 18% | Thin rules. White inside the blue bands |
| `--lamp` | `#ffcb2e` | Light only: the bulb, first places, the visitor's row, the main button on blue. Never text on white |

## Type

Hanken Grotesk, one family. Size and weight make the hierarchy. No uppercase labels above headings. Text is 15 px or larger.

## Motion

- Motion answers the visitor or explains a change. Nothing fades in just because it was scrolled to.
- Only `transform`, `opacity`, `clip-path` and colour are animated, and the line under a menu link.
- Nothing hides content before the animation has run. Without JavaScript, everything can be read.
- An idle page is still. With reduced motion, every state is reached at once.

## Not here

Gradients, glass, rounded cards in a grid, icons in circles, emoji, counters that count up, invented numbers, scroll-locked scenes longer than one extra screen.

One exception: when a visitor switches the light off, a radial gradient is the beam of the lamp.
