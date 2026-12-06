# Royal Palace — color palette

Burgundy cloth, ivory paper, and a small amount of gold. Gold is reserved for rules, ornaments, and type on the dark covers. It is not the fill of every section.

| Role | Token | Hex | Use |
| --- | --- | --- | --- |
| Primary burgundy | `--color-burgundy` | `#641E32` | Cover cloth, back cover, emphasis on paper |
| Deep maroon | `--color-maroon` | `#35111D` | Spine, cover hover, photo scrim |
| Antique gold | `--color-gold` | `#A77B38` | Hairline rules and ornaments only |
| Champagne gold | `--color-champagne` | `#D8C7A0` | Type and borders on burgundy |
| Warm ivory | `--color-ivory` | `#F4EBDD` | Endpapers, family panel |
| Paper white | `--color-paper` | `#FBF8F1` | Inside pages |
| Dark text | `--color-text` | `#30251F` | Body on paper |
| Muted text | `--color-muted` | `#78685B` | Dates, captions, hints |
| Border | `--color-border` | `#D6C29B` | Rules on paper, fields |
| Dark background | `--color-ground` | `#25151A` | The room around the book |

Tokens are declared on `:root` in `style.css`. No other hues are used.

## Contrast

Measured as relative luminance.

- `#30251F` on `#FBF8F1` — 14.04:1
- `#30251F` on `#F4EBDD` — 12.60:1
- `#78685B` on `#FBF8F1` — 5.04:1
- `#78685B` on `#F4EBDD` — 4.52:1
- `#641E32` on `#FBF8F1` — 11.16:1
- `#641E32` on `#F4EBDD` — 10.02:1
- `#D8C7A0` on `#641E32` — 7.10:1
- `#D8C7A0` on `#35111D` — 10.08:1
- `#D8C7A0` on `#25151A` — 10.49:1
- `#FBF8F1` on `#641E32` — 11.16:1
- `#F4EBDD` on `#35111D` — 14.23:1
- `#FBF8F1` on `#25151A` — 16.49:1

`#A77B38` on paper is about 3.2:1, and on burgundy about 3.1:1. Antique gold is used for strokes, not for small type. Names on the cover are champagne. Names on paper are burgundy.

## Type on each ground

- Paper and ivory: text `#30251F`, secondary `#78685B`, headings `#641E32`.
- Burgundy covers: text `#D8C7A0` or `#FBF8F1`.
- Controls on the dark room: `#D8C7A0`.
