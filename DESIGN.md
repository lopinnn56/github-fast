---
version: "4.5"
name: Signal Grid
description: "A Swiss-editorial developer-tool style: flat warm paper canvas with a visible hairline column grid, ink-black grotesk headlines, monospace for every piece of data, square corners, zero shadows and zero glassmorphism, and a single signal green reserved for 'go' — available nodes, primary actions and the one live indicator."
colors:
  light:
    canvas: "#F3F3EE"
    surface: "#FBFBF8"
    field: "#FFFFFF"
    well: "#E8E8E1"
    ink: "#111411"
    text: "#1E231F"
    muted: "#5F6862"
    muted-2: "#8D958F"
    hairline: "rgba(17, 20, 17, .12)"
    hairline-strong: "rgba(17, 20, 17, .26)"
    signal: "#0A8F5C"
    signal-strong: "#087A4E"
    signal-soft: "#E2F2EA"
    signal-ink: "#FFFFFF"
    mark-bg: "#111411"
    mark-fg: "#3DDC97"
    bad: "#C0392B"
    bad-soft: "#F7E8E5"
  dark:
    canvas: "#0C0E0D"
    surface: "#121614"
    field: "#0F1311"
    well: "#1A211D"
    ink: "#F0F4F1"
    text: "#D5DDD7"
    muted: "#8A968F"
    muted-2: "#5D6962"
    hairline: "rgba(255, 255, 255, .10)"
    hairline-strong: "rgba(255, 255, 255, .24)"
    signal: "#3DDC97"
    signal-strong: "#5EE6AA"
    signal-soft: "rgba(61, 220, 151, .10)"
    signal-ink: "#04150D"
    mark-bg: "#3DDC97"
    mark-fg: "#04150D"
    bad: "#F08A8A"
    bad-soft: "rgba(240, 138, 138, .10)"
typography:
  display: { fontFamily: "Inter Tight", fontSize: "clamp(46px, 6.2vw, 88px)", fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.05em" }
  section-title: { fontFamily: "Inter Tight", fontSize: "clamp(30px, 3.8vw, 48px)", fontWeight: 800, lineHeight: 1.04, letterSpacing: "-0.04em" }
  lede: { fontFamily: "Inter Tight", fontSize: 15.5px, fontWeight: 400, lineHeight: 1.85 }
  body: { fontFamily: "Inter Tight", fontSize: 14px, fontWeight: 400, lineHeight: 1.8 }
  row-bold: { fontFamily: "Inter Tight", fontSize: 13px, fontWeight: 600, lineHeight: 1.4 }
  eyebrow: { fontFamily: "JetBrains Mono", fontSize: 11px, fontWeight: 500, letterSpacing: "0.1em" }
  data: { fontFamily: "JetBrains Mono", fontSize: 11px, fontWeight: 400, lineHeight: 1.75 }
  micro: { fontFamily: "JetBrains Mono", fontSize: 10px, fontWeight: 500, letterSpacing: "0.08em" }
rounded:
  xs: 2px
  sm: 4px
  md: 6px
  lg: 8px
spacing:
  container: 1200px
  gutter: 32px
  gutter-mobile: 18px
  section-y: 88px
  section-y-mobile: 60px
  nav-height: 64px
  control-height: 54px
  hairline: 1px
  strong-rule: 2px
---

## Project overrides

- **Target medium**: desktop-first responsive web app (Vue 3 + Vite) with light and dark themes via `<html data-theme="light|dark">` and `prefers-color-scheme` fallback; persisted in `localStorage` key `gh_accel_theme`.
- **Brand accent**: signal green replaces cobalt — light `#0A8F5C` (strong `#087A4E`, soft `#E2F2EA`, ink `#FFFFFF`), dark `#3DDC97` (strong `#5EE6AA`, soft `rgba(61,220,151,.10)`, ink `#04150D`). It only ever means "go": available nodes, the convert button, primary hover, live status dots and the active FAQ marker.
- **Fonts**: web sans **Inter Tight** (400/500/600/700/800) for headings and UI, **JetBrains Mono** (400/500/600) for URLs, hosts, latency, indices, eyebrows and metadata. Loaded non-blocking from Google Fonts with a system fallback stack.
- **Canvas**: flat `--bg` paper with a centered 1200px `.bg-grid` frame: 1px vertical hairlines at the container edges and at 25% intervals, at 50% opacity. No gradients, no glow blobs, no floating badges, no glassmorphism.
- **Surfaces**: flat panels with a 1px hairline border, a 2px ink top edge and an 8px radius. No box-shadows anywhere; depth comes from hairlines, surface contrast and inverted ink blocks.
- **All product features preserved**: converter, batch mode, mode switch, Release resolver, token config, node manager, health check, FAQ, footer.

# Design System: Signal Grid

## 1. Visual Theme & Atmosphere

Signal Grid is a technical editorial sheet: warm paper, ink-black type, visible column rules and data set in monospace. It borrows the restraint of Vercel's Geist minimalism (black, white, functional grays; color only for state), the structure of Swiss International Typographic Style (flush-left asymmetric layout, hairline rules, oversized numerals, one accent, square corners, no shadows) and the tight grotesk tracking of Linear and Raycast.

The page reads like a well-set spec sheet. Every section opens with a 1px ink rule, a monospace eyebrow (`01 — 转换`) and a large flush-left headline, with the description aligned to the bottom of a narrow right column. Nothing floats, nothing glows, nothing blurs. The only motion is a 10px fade-up on scroll and a slow pulse on live status dots.

## 2. Color Palette & Roles

### Ink & text
- **Ink** `#111411`: headlines, bold row names, strong rules, inverted button fills.
- **Text** `#1E231F`: body copy, input values.
- **Muted** `#5F6862`: descriptions, hints, secondary labels.
- **Muted-2** `#8D958F`: placeholders, metadata, indices, footer legal line.

### Surfaces
- **Canvas** `#F3F3EE`: flat paper background.
- **Surface** `#FBFBF8`: panels (tool, nodes, hero sheet).
- **Field** `#FFFFFF`: inputs and inset rows.
- **Well** `#E8E8E1` / **Well-2** `#EFEFE9`: hover fills, inline code chips.
- **Hairline** `rgba(17,20,17,.12)` / **Hairline strong** `rgba(17,20,17,.26)`: all borders and dividers.

### Signal green
- **Signal** `#0A8F5C`: convert button, live dots, pinned rails, active FAQ marker, hover on primary buttons, the second line of the hero headline.
- **Signal soft** `#E2F2EA`: pinned rows, first output row, active tags.
- **Signal ink** `#FFFFFF`: text on signal fills.
- **Bad** `#C0392B` / `#F7E8E5`: failed latency badges and removed-node notices only.

## 3. Typography & Hierarchy

| Role | Font | Size | Weight | Tracking | Use |
|---|---|---|---|---|---|
| Display | Inter Tight | clamp(46–88px) | 800 | −0.05em | Hero headline, two lines |
| Section title | Inter Tight | clamp(30–48px) | 800 | −0.04em | Section `h2` |
| Lede | Inter Tight | 15.5px | 400 | 0 | Hero paragraph |
| Body | Inter Tight | 14px | 400 | 0 | Feature and FAQ copy |
| Row bold | Inter Tight | 13px | 600 | 0 | Node names, result names, questions |
| Eyebrow | JetBrains Mono | 11px | 500 | +0.1em | Section indices and labels |
| Data | JetBrains Mono | 11px | 400 | 0 | URLs, hosts, latency, counts |
| Micro | JetBrains Mono | 10px | 500 | +0.08em | Tags, sheet header, footer meta |

Principles: hierarchy comes from size, weight and family — never from color alone. Latin display type is tight and heavy; Chinese falls back to the system CJK sans at the same weight. Monospace always signals "this is data".

## 4. Component & Surface Craft

- **Navigation**: full-width sticky bar, 64px tall, paper background at 90% with a light blur, 1px bottom hairline that strengthens on scroll. Logo = 28px square mark (ink square with green bolt in light, green square with dark bolt in dark) + wordmark + bordered mono tag `纯前端`. Links get a 1.5px green underline on hover. Right side: square theme toggle, bordered mono `GITHUB ↗`, ink `开始转换` button.
- **Hero**: asymmetric two-column grid (1.12fr / 0.88fr). Left: mono eyebrow with a 7px green square, 88px headline, muted lede, ink primary + outlined secondary buttons, and a hairline-topped stat strip with 32px tabular numerals. Right: a flat **conversion sheet** — 1px border, 2px ink top edge, 8px radius, two `+` registration marks outside the corners. Header `CONVERT.PREVIEW` / `● LOCAL`; body has an `IN` row, a hairline flow divider labelled `31 NODES · 6H CHECK`, an `OUT` group with a 2px green left rail and three output rows (first tinted green), node chips with green dots, and a mono footer.
- **Section header**: 1px ink top rule, 20px padding, two columns (title left, 340px description right, bottom-aligned). Eyebrow = green index + 24px hairline + label.
- **Panels** (`.tool-panel`, `.nodes-card`): surface fill, 1px hairline border, 2px ink top edge, 8px radius, 28–30px padding.
- **Buttons**: 4px radius, 1px border. Primary = ink fill with canvas text, hover flips to signal green. Ghost = transparent with strong hairline, hover fills surface and darkens border. Mini buttons = 2px radius, surface fill, hairline border, hover ink border.
- **Inputs**: 6px radius, 1px strong hairline, field fill, mono text; focus turns the border ink and adds a 3px signal-soft ring. Keycap hints use a 2px bottom border.
- **Result rows**: hairline-separated list; each row is `bold node name | 1px pipe | mono URL` with bordered mini actions. Pinned rows get a signal-soft fill and a 2px green left rail.
- **Node rows**: same pipe pair with mono host and a bordered mono latency tag (green when OK, red when failed). Actions are ghost buttons that gain a hairline border on hover.
- **FAQ**: hairline list with CSS-counter mono indices (`01`–`05`), 15.5px semibold questions, mono `+` / `−` marker, indented answers.
- **Footer**: 1px ink top rule, four columns with mono uppercase headings, mono status line with green dot, mono legal bottom line.

## 5. Layout, Spacing & Rhythm

- Container 1200px with 32px gutters (18px on mobile); sections 88px vertical padding (60px mobile).
- Section rhythm: ink rule → 20px → eyebrow → 14px → title → 40px → content.
- Hero: 76px top / 88px bottom padding, 56px column gap.
- Grid: 12-column feel via the visible `.bg-grid` at 25% intervals; content aligns flush-left to the container edge.
- Breakpoints: 960px (hero stacks, section header stacks, nav links hide) and 640px (mobile gutters, stacked controls, hidden registration marks).

## 6. Motion

- Scroll reveal: opacity 0 → 1 and translateY 10px → 0 over 420ms ease-out, staggered 70ms per sibling, with a 1.5s safety fallback.
- Hover/active: 120–180ms color, border and background transitions; primary buttons press down 1px.
- Live dots pulse opacity 1 → 0.35 → 1 over 2.4s.
- `prefers-reduced-motion: reduce` disables all animation and smooth scrolling.

## 7. Do's & Don'ts

**Do**
- Keep the canvas flat and the column grid faintly visible.
- Set every URL, host, latency, index and count in JetBrains Mono.
- Use hairline rules and the 2px ink top edge to separate surfaces.
- Reserve signal green for "go" states and the primary action.
- Keep corners at 2–8px and shadows at zero.

**Don't**
- Don't add gradients, glow blobs, floating badges, glassmorphism or drop shadows.
- Don't introduce a second decorative hue; semantic tag colors (raw/file/repo/gist) and error red are the only exceptions.
- Don't use pill-shaped buttons, rounded 20px+ cards or centered hero layouts.
- Don't use emoji as UI icons or decorative illustrations.
- Don't animate anything that isn't a state change.
