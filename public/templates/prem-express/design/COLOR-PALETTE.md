# Prem Express — color palette

A first-class ticket. The interface is maroon, brass, and paper. Sky, forest, and sunset belong to the landscape and the station boards, not to buttons or type.

| Role | Token | Hex | Use |
| --- | --- | --- | --- |
| Primary | `--color-primary` | `#6E2C38` | Buttons, ticket rules, script |
| Primary hover | `--color-primary-hover` | `#5A2430` | Reserved for pressed maroon |
| Secondary | `--color-secondary` | `#1C3148` | Night sky, HUD |
| Accent (text) | `--color-accent` | `#7A5424` | Brass used as type on paper |
| Accent line | `--color-accent-line` | `#C4A36A` | Borders, the gold button |
| Background | `--color-background` | `#F3EDE3` | Tickets and the plaque |
| Surface | `--color-surface` | `#FBF8F2` | Type on maroon buttons |
| Text | `--color-text` | `#1C2430` | Body |
| Muted | `--color-muted` | `#5E5148` | Year line, ticket stubs |
| Border | `--color-border` | `#E2D5C4` | Paper edges |

Landscape stops, used only in the sky and scenery:

| Stop | Hex | Where |
| --- | --- | --- |
| Sky | `#A9C9D8` | Morning |
| Sky deep | `#7EADC2` | Top of morning |
| Sky warm | `#E7D7B4` | Horizon |
| Sun | `#E4C27A` | Sun, even flags |
| Sunset | `#D9896E` | Sunset sky, odd flags |
| Rose | `#C47C7C` | Sunset middle |
| Peach | `#E4C4A8` | Sunset end |
| Forest | `#2C5340` | Station boards and the nameboard |
| Leaf | `#6E9468` | Garden horizon |
| Night | `#141C2E` | Night and the terminal |
| Night lift | `#24344A` | Night horizon |

## Contrast

- `#1C2430` on `#F3EDE3` — 13.4:1
- `#5E5148` on `#F3EDE3` — above 5:1
- `#6E2C38` on `#F3EDE3` — 8.7:1
- `#FBF8F2` on `#6E2C38` — 9.2:1
- `#1C2430` on `#C4A36A` — 6.5:1
- `#C4A36A` on `#141C2E` — 7.1:1

## Interactive states

- Buttons change color in 180ms.
- The platform leaves in 1080ms. The sky eases over the same duration, so the light does not snap while the train is still moving.
- Station-to-station travel is a critically damped spring (stiffness 4.2, damping 4.1) and settles in about two seconds.
- Focus is a 2px brass outline.
