# Motion

Every movement on the site uses one ease and long settles, so it reads as calm rather than busy.

| Token (in CSS) | Value | Used for |
| --- | --- | --- |
| `--nav-ease` | `cubic-bezier(0.22, 1, 0.36, 1)` | The nav, word and text reveals: quick to start, long to settle. |
| Picture uncover | `cubic-bezier(0.65, 0, 0.35, 1)` 1100ms | Card pictures uncovered bottom-up with `clip-path`, settling from `scale: 1.15` over 1600ms. |
| Glide | spring, `duration: 1.1`, `bounce: 0` | The current-page highlight moving between nav pills (Motion `layoutId`). |
| Page name reveal | 900ms width, 700ms opacity + 4px blur | A pill's name opening beside its number. |
| Word rise | 1000ms, 45ms stagger | Page openings: each word rises 0.45em out of a 6px blur. |
| Text in | 1200ms, `--reveal-delay` stagger of 90ms per column | Headings, cards and lists fading up 1.75rem as they scroll in. |
| Nav arrival | 1200–1400ms, 200/350/500ms delays | Top line fades down; the two bars rise in from a blur. |
| Hover colour | 500ms | Pill and button colour changes. |
| Press | `scale: 0.96`–`0.97`, 300ms | Every button and pill on press. |
| Theme switch icon | 1100ms rotate 180° | The half-filled circle turns over. |

Rules:
- Animate only `opacity`, `translate`, `scale`, `rotate`, `filter` and `clip-path`.
- No bounce, no loops, no parallax on text.
- `prefers-reduced-motion: reduce` turns every transition and reveal off; content shows at once.
