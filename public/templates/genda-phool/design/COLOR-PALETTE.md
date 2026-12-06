# Genda Phool — color palette

Marigold lacquer on sandstone. The interface uses one red, one flower gold, and one paper. Dark chapters are the same lacquer, not a second palette.

| Role | Token | Hex | Use |
| --- | --- | --- | --- |
| Primary | `--color-primary` | `#7A2430` | Buttons, RSVP ground, curtain |
| Primary hover | `--color-primary-hover` | `#641E28` | Button hover |
| Secondary | `--color-secondary` | `#C4842A` | Marigold marks, haldi wash |
| Accent (text on paper) | `--color-accent` | `#7D5E2E` | Eyebrows, Hindi lines, names on cream |
| Accent line | `--color-accent-line` | `#C6A56A` | Borders, gold type on dark grounds |
| Background | `--color-background` | `#F6F0E4` | Page and gallery |
| Surface | `--color-surface` | `#FBF7F0` | Cards, family, haldi |
| Text | `--color-text` | `#2C1C16` | Body |
| Muted | `--color-muted` | `#5C4A40` | Secondary copy |
| Border | `--color-border` | `#E3D3BE` | Cards on paper |
| Inverse | `--color-inverse` | `#241412` | Reception, footer, desktop welcome |

Deep lacquer `#4C151C` is the invitation ground. Leaf `#1E3A2C` is only the mehendi chapter, as henna rather than a second brand color.

## Contrast

Checked as pairs, not as a screenshot guess.

- `#2C1C16` on `#F6F0E4` — 14.4:1
- `#7A2430` on `#F6F0E4` — 8.7:1
- `#5C4A40` on `#F6F0E4` — 7.4:1
- `#7D5E2E` on `#F6F0E4` — 5.3:1
- `#FBF7F0` on `#7A2430` — 9.3:1
- `#C6A56A` on `#241412` — about 8:1

`#C6A56A` on cream is about 2:1, so it is never used for small type on paper. Those lines use `#7D5E2E`.

## Interactive states

- Buttons move in 180ms with `cubic-bezier(0.2, 0.8, 0.2, 1)`.
- Hover darkens the lacquer to `#641E28`. Ghost buttons take a 8% gold wash.
- Focus is a 2px gold outline, offset 3px.
- Selection is `#E6D3A8` with ink text.
