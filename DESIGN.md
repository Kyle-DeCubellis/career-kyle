# DESIGN.md - kyledecubellis.com

Direction: **engineering datasheet**. The page reads like the documentation behind a shipped product: warm drafting-paper background, near-black ink, one signal orange, monospaced callouts, figure labels, hairline rules. It belongs to someone who has signed off on spec sheets, patent drawings and production builds. It is not a SaaS landing page.

Rules: no gradients, no glass, no stock photos, no count-up numbers, no three identical cards. Every number on the page is server-rendered and traceable to a fact.

## Color

All colors are CSS variables in `app/globals.css` and Tailwind tokens (`bg-paper`, `text-ink`, ...). Dark mode follows `prefers-color-scheme`.

| Token | Light | Dark | Role |
|---|---|---|---|
| `paper` | `#F3EFE6` | `#12110E` | Page background |
| `paper-2` | `#EAE5D9` | `#1B1A16` | Inset panels (spec table, figure plates) |
| `ink` | `#16150F` | `#ECE7DC` | Headings, body text, primary button fill |
| `muted` | `#5C574C` | `#A29C8E` | Secondary text, labels (6.3:1 / 6.9:1) |
| `rule` | `#D6D0C2` | `#2E2C26` | Hairlines, borders, grid lines |
| `signal` | `#B5400B` | `#FF7A3D` | The one accent: links on hover, markers, the curve, focus ring (4.9:1 / 7.3:1) |

The signal color appears at most once or twice per screen.

## Typography

- **IBM Plex Sans** (variable, 100-700): headings and body. It is engineered and humanist, without the default-Inter look.
- **IBM Plex Mono** (400, 500): labels, figure numbers, dates, spec values, patent numbers.
- Both are self-hosted with `next/font/local` from `app/fonts/`.

| Name | Size / line-height | Weight | Use |
|---|---|---|---|
| display | clamp(2.6rem, 6.4vw, 5.25rem) / 0.98 | 600, -0.035em | Hero headline |
| h2 | clamp(1.75rem, 3.2vw, 2.5rem) / 1.08 | 600, -0.02em | Section titles |
| h3 | 1.375rem / 1.25 | 600 | Company names, item titles |
| lead | 1.1875rem / 1.55 | 400 | Hero and section intros |
| body | 1.0625rem / 1.65 | 400 | Paragraphs, max 66ch |
| small | 0.9375rem / 1.5 | 400 | Captions, secondary details |
| label | 0.75rem / 1.4 mono, uppercase, 0.08em | 500 | Section callouts, figure labels |

## Spacing and layout

- 4px base. Use 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.
- Content width: 72rem container. Text columns stay under 66ch.
- Sections have 96px vertical padding (64px on mobile) and open with a hairline rule plus a mono callout (`02 / Build log`).
- Desktop uses a 12-column grid with a left label column (3 cols) and a content column (9 cols). This asymmetric layout is the signature move; sections are not centered.

## Shape and depth

- Radius: 0 for rules, tables and plates; 2px for buttons and tags. Square corners suit a drawing sheet.
- No shadows. Depth comes from `paper-2` insets and 1px `rule` borders.

## Components

- **Primary button**: `ink` fill with `paper` text and 2px radius. Hover shifts to `signal`. Focus shows a 2px `signal` outline with a 3px offset.
- **Secondary button**: 1px `ink` border on a transparent fill. Hover inverts it.
- **Text link**: `ink` text with a 1px underline at 0.2em offset. Hover turns it `signal`.
- **Spec table**: rows of label, dotted leader and mono value, with a source note in `muted`.
- **Figure plate**: `paper-2` panel with a 1px `rule` border, a line drawing, a `FIG. n` label and a caption in mono.
- **Nav**: sticky, `paper` at 92% opacity with a hairline bottom border. Wordmark on the left, three anchors and an email on the right.
- **Footer**: a single row of mono text.

## Imagery and icons

- No photos. Visuals are single-weight (1.25px) line drawings in `ink` with one `signal` detail, the way a patent figure is drawn. They are hand-built SVG and decorative (`aria-hidden`).
- No icon set. Use plain arrows (`↗`, `→`) in text.

## Motion

- One entrance: the hero curve draws in once (CSS `stroke-dashoffset`, 1.6s).
- Nothing else animates on scroll. All motion is disabled under `prefers-reduced-motion`.
