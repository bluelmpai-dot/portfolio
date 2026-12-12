# Lwin Min Paing

The portfolio of Lwin Min Paing, a brand and UI designer from Myanmar. The site is quiet so the work can be loud: one plain sans, soft charcoal on warm off-white, small radii, and slow, smooth motion. Built from the live code (Next.js, `app/globals.css` and the shell, site and works components) at commit 5e28203.

## Files

| File | What it holds |
| --- | --- |
| [tokens.json](tokens.json) | Every colour (light and dark), type style, spacing, radius and shadow, with a note on when to use each. |
| [motion.md](motion.md) | Every easing and timing on the site. |
| [components.md](components.md) | The eight building blocks: what each is for and the tokens it uses. |
| [preview.html](preview.html) | Open in a browser to see all eight components drawn with the tokens. |

The code is the source of truth: `app/globals.css` (tokens), `components/shell`, `components/site` and `components/works`. When a value changes there, change it here too. The same system is published as a private Claude artifact: https://claude.ai/artifact/Wum2bQeark9b87qzeXbDfi

## Voice

- Plain, warm and short. First person on page openings ("the things I make when nobody asked").
- Sentences end with a full stop, even on one-word openings: "Work." "Play."
- Em dashes join a clause, never exclamation marks or emoji.
- Do: name the thing ("Colour tool — web app"). Don't: superlatives, buzzwords, "passionate".

## Colour

- Two themes, light first. Pages sit on `bg`; text is `fg`, the strongest words `fg-strong`.
- Quiet words are `fg-2`: the grey lead of every opening statement, captions, list items. It is under 4.5:1 in light, so keep it for large lead words and secondary captions, never for the only copy of anything important.
- Anything light on dark uses `soft-white`, never pure white. That covers the nav pills (`pill-fg`), the dark `closing` panels (Contact, footer).
- `closing` is the same near-black in both themes: the site always ends dark.
- There is no brand hue. The colour on the site comes from the projects' pictures; the chrome stays neutral.

## Type

- One family: **Geist** (Google Fonts, regular 400 and medium 500), loaded with `next/font` as `--font-grotesk` and used through `--font-sans`. No serif, no italics.
- `mega` for page openings, `heading` for sections and list labels, `card-name` for titles, `bio` for long reading, `body` and `label` for small print.
- Big type is regular weight with negative tracking; medium (500) is only for small labels and card names.

## Layout

- Edges and column gaps are `gutter`. Content is a 1 : 2 grid (a label column, then content across two) and project cards three across (two under 1000px, one under 640px).
- Openings sit low on the first screen (`min-height: clamp(26rem, 62svh, 40rem)`), then a full-bleed picture band.
- Pictures are upright 4 : 5 with `card-radius` corners on a `fg-3` placeholder.
- Leave `section` space before the footer.

## Navigation

The nav is fixed chrome in two parts: the name and role across the top (scrolls away), and two frosted `pill-bar` bars at the foot of the screen. Bottom left: numbered page pills 01–05 (Home, Work, Play, About, Contact); the current page shows its name on a `pill-current` highlight that glides between pills. Bottom right: the light/dark switch and "Get in touch" with the portrait.

## Motion

Slow, smooth and calm. See [motion.md](motion.md) for every timing. In short: one ease (`cubic-bezier(0.22, 1, 0.36, 1)`), long settles (0.9–1.4s), opacity plus a small blur or rise, springs with no bounce. Everything turns off under `prefers-reduced-motion`.

## Imagery and icons

- Work pictures carry the colour: mockups, illustrations, posters, shown large and uncropped in spirit.
- No logo mark: the name set in Geist is the identity. No icon set; the only glyphs are arrows (→ ↗) in text and the half-filled circle of the mode switch.
