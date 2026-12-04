# ClickOps design system

A quiet studio page. Hairline rules, Inter, and the brand navy do the work. No gradients, glow, or stock dashboards.

## Color

| Token | Value | Use |
| --- | --- | --- |
| `--color-text-primary` / `--color-cta` | `#14213D` | Headlines, buttons, navy panels |
| `--color-brand-blue` | `#2563EB` | Eyebrows, links, focus |
| `--color-text-secondary` | `#475569` | Body copy |
| `--color-text-tertiary` | `#64748B` | Indexes and meta |
| `--color-surface-secondary` | `#F3F5F8` | Bands and wireframe bars |
| `--color-on-navy` | `#F3F5F8` | Text on navy |
| `--color-on-navy-muted` | `#D5DCE6` | Secondary text on navy |
| `--color-line` | `rgba(20, 33, 61, 0.14)` | Frames and rules |
| White | `#FFFFFF` | Page ground |

Tints are mixes of these. Do not add neon, cyan, or a gradient.

## Type

Inter, with `cv11` and `ss03`. Sizes live in the `.type-*` classes in `src/app/globals.css`. Do not restyle Tailwind’s `text-lg` / `text-xl` / `text-2xl`.

| Class | Role |
| --- | --- |
| `.type-hero` | Page title. `clamp(2.5rem, 4.4vw, 4.25rem)`, line-height 0.98 |
| `.type-section` | Section title. `clamp(2rem, 3.1vw, 3.25rem)` |
| `.type-title` / `.type-card` | Smaller card labels |
| `.type-panel` | Card titles. `1.5rem`, `1.75rem` from `1024px`, line-height 1.2, balanced |
| `.type-lede` | Intro under a title |
| `.type-body` | Paragraphs, `#475569` |
| `.type-eyebrow` | Blue small-caps label |
| `.type-mono` | Indexes such as `01` |

## Space, radius, shadow

- Section padding: `4.5rem`, `7rem` from `1024px` (`.section-y`).
- Cards and buttons share `--radius-frame` and `--radius-control`: `0.75rem`.
- A card is a white surface, a 1px hairline (`rgba(20, 33, 61, 0.1)`), and a layered navy shadow. On `#F3F5F8` bands the white surface is what lifts the card. Navy panels use the same shadow.
- `--shadow-rest`: `0 1px 2px rgba(20, 33, 61, 0.05), 0 10px 24px -12px rgba(20, 33, 61, 0.16)`.
- `--shadow-raised`: `0 2px 4px rgba(20, 33, 61, 0.06), 0 22px 40px -16px rgba(20, 33, 61, 0.22)`.
- `.frame`, `.surface-s0`, `.surface-s1`, and `.surface-s2` sit at rest. `.card-lift` rises 4px and takes the raised shadow on hover. Reduced motion keeps the shadow and skips the move.
- Card padding is `1.75rem`, `2.25rem` from `640px`.
- Container max width is `1200px`.

## Components

| Piece | Where |
| --- | --- |
| Button | `src/components/ui/Button.tsx` — primary navy, secondary line, ghost on navy |
| Section header | `src/components/ui/SectionHeading.tsx` |
| Call to action | `src/components/ui/CtaPair.tsx` — book on the site, and Messenger |
| Wireframe | `src/components/ui/WorkflowFrame.tsx` — structure only, no counts or names |
| Nav / footer | `src/components/layout/Navbar.tsx`, `Footer.tsx` |
| Lists | Ruled rows and numbered cells inside each section |

The homepage is a stack of those pieces: hero with a wireframe, a four-niche index, three service cells, a 2×2 solution grid, two written work notes, a three-step process, the founder portrait, an EduAutomate wireframe, and the booking form.
