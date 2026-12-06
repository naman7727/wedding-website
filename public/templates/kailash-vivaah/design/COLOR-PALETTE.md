# Kailash Vivaah — color palette

A night ridge lit by temple gold. Every chapter is the same navy family. Gold is the only accent. Text is warm ivory, so the page reads as lamplight rather than a blue dashboard.

| Role | Token | Hex | Use |
| --- | --- | --- | --- |
| Primary | `--color-primary` | `#16345C` | Royal blue, dawn sky, emphasis |
| Secondary | `--color-secondary` | `#C6A36A` | Temple gold, borders, buttons |
| Accent | `--color-accent` | `#E7D3A1` | Italic blessings, light gold type |
| Background | `--color-background` | `#081426` | Chapters, page |
| Surface | `--color-surface` | `#122844` | Raised panels, alternate rites |
| Text | `--color-text` | `#F4F1EA` | Body and names |
| Muted | `--color-muted` | `#C5BEB2` | Places, captions, footer |
| Midnight | `--midnight` | `#060E1C` | Welcome, families, gallery |
| Deep gold | `--gold-deep` | `#8C6A38` | Diya bowl, progress bar |
| Border | `--color-border` | `rgba(198, 163, 106, 0.45)` | Frames |

Dawn sky stops `#143056` and `#2A5A86` appear only while the gate opens.

## Contrast

- `#F4F1EA` on `#081426` — 16.3:1
- `#C5BEB2` on `#081426` — 10.4:1
- `#C6A36A` on `#081426` — 7.8:1
- `#E7D3A1` on `#081426` — 12.5:1
- `#1A1408` on the gold button — above 6:1

## Interactive states

- Buttons and the navigation use 180–280ms, `cubic-bezier(0.2, 0.8, 0.2, 1)` or the enter curve.
- The gate doors take 1080ms. The overlay then fades in 700ms.
- Focus is a 2px gold outline.
- Errors stay `#E7A090` / `#F0B4A2`, separate from the gold, so a mistake is not mistaken for ornament.
