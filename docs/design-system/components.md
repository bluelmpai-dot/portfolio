# Components

The eight building blocks of the site, in the order they appear on a page. Each names the tokens it uses (see [tokens.json](tokens.json)); [preview.html](preview.html) draws them.

## PageNav

The frosted bar of numbered page pills fixed at the bottom left of every page. The current page opens to show its name on the `pill-current` highlight; hovering any pill opens its name too.

- Pills 01–05 link to Home, Work, Play, About and Contact, in that order (`PAGES` in `data/site.ts`). Project pages count as Work.
- Bar: `pill-bar` with an 18px backdrop blur, `bar-radius`, `pill-inset` padding and gap.
- Pill: `pill-height` tall, `pill-radius`, `pill` fill; text `label` at 55% `soft-white`, the current one in `pill-fg`.
- The highlight glides between pills (spring, 1.1s, no bounce); names open over 900ms with a soft blur.
- Static rendition below; the live one is `components/shell/SiteNav.tsx`.

## TalkPill

The bottom-right bar: the light/dark switch and "Get in touch" with Lwin's portrait, linking to the Contact page.

- Same bar as PageNav (`pill-bar`, `bar-radius`, `pill-inset`).
- Mode switch: a round `pill` button holding a half-filled circle that turns over (1100ms) when the theme changes.
- Portrait tile: `pill-height` square, `pill-radius`, cropped to the face (object-position 50% 20%); tilts −6° and grows 6% on hover.
- Text pill: `pill-current` fill, `label` in `pill-fg`.

## Statement

The opening of every page: one large `mega` sentence low on the first screen, its lead words in `fg-2` and the rest in `fg`.

- Lead: the name on Home ("Lwin Min Paing"), the page name with a full stop elsewhere ("Work.", "Play.").
- The words rise in one after another (45ms apart, 1s each, from a 6px blur).
- Max width 21em; padding `gutter` at the sides; min height `clamp(26rem, 62svh, 40rem)`.
- Live: `components/site/Statement.tsx`.

## ProjectCard

A project in the grid: an upright 4 : 5 picture with `card-radius` corners, then the name in `card-name` and its kind in `body` / `fg-2`. The whole card links to the project page.

- Three across, `gutter` between columns, `card-gap` between rows; two under 1000px, one under 640px.
- The picture is uncovered from the bottom up as it scrolls in, staggered 90ms per column, and scales to 1.04 on hover (1.1s).
- Placeholder fill `fg-3` while loading. The same card is used for Play pieces, which open in a lightbox instead.
- Live: `components/works/WorkGrid.tsx`.

## PillButton

The one filled button: a `round` pill in `blue` (near-black in light, near-white in dark) with `bg`-coloured text and a trailing arrow. Used for "See all 7 projects" and "More on Dribbble ↗".

- Height 2.75rem, padding 0 1.25rem, `label` weight 500.
- The arrow nudges 0.2rem right on hover; the button presses to 0.97.
- At most one per view. Everything else is a plain text link.

## AboutList

A labelled list on the About page: the label in `heading` / `fg` right-aligned in the first column, the items in `heading` / `fg-2` in two columns across the next two.

- Used for Services, Tools, Currently and Elsewhere (links with ↗).
- Grid 1 : 2 with `gutter` gaps; lists fade up as they scroll in.

## ContactBlock

The dark block that is the Contact page: always `closing` with `soft-white` text, whatever the theme.

- "Contact" label in `heading`, the invitation in `mega` (first sentence quieter, in grey), the email large with a 1px underline that wipes away on hover.
- Facts row in `label`: Based in (with live local time), Status, Elsewhere.
- On this page the top bar's name and role switch to `soft-white` too.

## FooterBar

The small-print strip that ends every page: `closing` background, `label` text in `soft-white` with `fg-2`-grey group labels, a hairline on top.

- Four columns: Contact (email, location), Elsewhere (Behance, Dribbble, Instagram), Settings (theme, sound, Privacy) and the copyright, right-aligned.
- Extra bottom padding (4.5rem) so the floating pill bars never cover it.
