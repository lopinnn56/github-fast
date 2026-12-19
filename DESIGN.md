---
version: alpha
name: Cobalt Pipe
description: "A hushed, airy iOS style for a spoken-language coach: a vertical mist gradient from warm paper-white to pale glacier blue, borderless white slabs that carry a bold term and a light gloss separated by a thin ink pipe, heavy black grotesque headlines over grey explanations, one floating white capsule docked at the bottom of every screen, and a single cobalt that only ever means 'voice'."
colors:
  primary: "#0B0D12"
  accent: "#2F66F6"
  light:
    canvas-top: "#FBFBF9"
    canvas-mid: "#EDF2F3"
    canvas-bottom: "#DCE8EE"
    surface: "#FFFFFF"
    well: "#E7EEF1"
    ink: "#0B0D12"
    text: "#23272E"
    secondary: "#7B838B"
    tertiary: "#A5ADB4"
    cobalt: "#2F66F6"
    cobalt-deep: "#1F4FD6"
    cobalt-soft: "#E4ECFF"
    shadow-tint: "#1B3A57"
  dark:
    canvas-top: "#0E1114"
    canvas-mid: "#10161B"
    canvas-bottom: "#132029"
    surface: "#1B2228"
    well: "#252E35"
    ink: "#F3F5F7"
    text: "#D9DEE3"
    secondary: "#8D969E"
    tertiary: "#636C74"
    cobalt: "#5C88FF"
    cobalt-deep: "#3E6BEA"
    cobalt-soft: "#1C2A4D"
    shadow-tint: "#000000"
typography:
  display: { fontFamily: SF Pro, fontSize: 36px, fontWeight: 700, lineHeight: 1.1, letterSpacing: -1.0px }
  title: { fontFamily: SF Pro, fontSize: 30px, fontWeight: 700, lineHeight: 1.15, letterSpacing: -0.7px }
  figure: { fontFamily: SF Pro, fontSize: 52px, fontWeight: 700, lineHeight: 1.0, letterSpacing: -1.8px }
  lede: { fontFamily: SF Pro, fontSize: 17px, fontWeight: 400, lineHeight: 1.4 }
  row-bold: { fontFamily: SF Pro, fontSize: 17px, fontWeight: 600, lineHeight: 1.2 }
  row-light: { fontFamily: SF Pro, fontSize: 17px, fontWeight: 400, lineHeight: 1.2 }
  section: { fontFamily: SF Pro, fontSize: 15px, fontWeight: 400, lineHeight: 1.2 }
  bubble: { fontFamily: SF Pro, fontSize: 17px, fontWeight: 400, lineHeight: 1.4 }
  button: { fontFamily: SF Pro, fontSize: 17px, fontWeight: 600, lineHeight: 1.0 }
  meta: { fontFamily: SF Pro, fontSize: 14px, fontWeight: 400, lineHeight: 1.3 }
  tag: { fontFamily: SF Pro, fontSize: 13px, fontWeight: 600, lineHeight: 1.0 }
  wordmark: { fontFamily: SF Pro Rounded, fontSize: 24px, fontWeight: 800, lineHeight: 1.0, letterSpacing: -0.4px }
rounded:
  tag: 7px
  row: 12px
  bubble: 18px
  card: 20px
  capsule: 9999px
spacing:
  margin: 24px
  capsule-margin: 16px
  row-height: 52px
  row-gap: 10px
  row-padding: 16px
  section-gap: 22px
  pipe-gap: 8px
  capsule-height: 54px
  cta-height: 58px
---

## Project overrides

- **Target medium**: desktop web app (Vue 3 + Vite), not iOS. No bottom tab bar or docked bottom capsule; the floating capsule becomes the sticky top navigation pill and the primary CTA capsule. All product features are preserved (converter, batch mode, mode switch, Release resolver, token config, node manager, health check, FAQ, footer).
- **Brand accent**: emerald replaces cobalt — light `#10B981` (deep `#059669`, soft `#E6F6EF`), dark `#34D399` (deep `#10B981`, soft `rgba(52,211,153,.12)`). Ink stays near-black `#0A0F0D`.
- **Canvas**: mist gradient — light `#FCFCFA → #F1F6F3 → #E3EFE9`; dark `#0A0F0D → #0E1513 → #11201A`. No graph-paper grid; one soft emerald bloom at top right.
- **Typography**: web sans **Inter** (400/500/600/700/800) + **JetBrains Mono** for URLs/meta. Display 64–88px weight 800 tracking −0.045em; CJK line-height 1.6; sentence case.
- **Themes**: light + dark supported via `<html data-theme="light|dark">` and `prefers-color-scheme` fallback; persisted in `localStorage` key `gh_accel_theme`.
- **Surfaces**: borderless white slabs (r24), soft emerald-tinted shadow; no nested cards; hairlines inside lists; rows r14, tags r7, capsules 999px.


# Design System: Cobalt Pipe (iOS)

All dimensions are iOS points (front matter writes `px`; 1px = 1pt). Reference device: iPhone 17 Pro, 402pt wide. Demo product: **ondo**, a fictional speaking partner for English learners.

## 1. Visual Theme & Atmosphere

Cobalt Pipe feels like a window on a foggy morning: quiet, bright, nothing pressing. The whole screen is one **vertical mist gradient** — warm paper-white (`#FBFBF9`) at the status bar, cooling through `#EDF2F3` to a pale glacier blue (`#DCE8EE`) at the home indicator. There is no nav bar, no tab bar, no divider. Content simply sits in the fog.

On that fog live plain **white slabs**: 52pt tall, 12pt radius, no border and no shadow. They read as paper strips because the canvas beneath them gets bluer as you go down — the lower a slab sits, the more it glows. Each slab carries the signature **pipe pair**: a semibold term, a 1.2pt ink vertical bar, then a regular-weight gloss (`Job interview | 12 min`, `I'd like a flat white | más cortés`). The pipe is the product idea made visible — your words on one side, their meaning on the other.

One object floats above everything: a **white capsule docked at the bottom**, 16pt from the edges, with a soft blue-tinted shadow. It changes job per screen (search, range switch, live microphone) but never its place. Colour is rationed: black ink, cool greys, and a single **cobalt** (`#2F66F6`) that is reserved for voice and progress — the mic, the waveform, the learner's own bubble, today's bar.

## 2. Color Palette & Roles

### Ink
- **Ink** `#0B0D12`: titles, the bold half of a pipe pair, the pipe itself, figures, avatar disc.
- **Text** `#23272E`: the light half of a pipe pair, bubble copy.
- **Secondary** `#7B838B`: ledes, hints, inactive segment labels, level tags.
- **Tertiary** `#A5ADB4`: section labels, placeholders, struck-through originals, bar values.

### Surfaces
- **Mist** `#FBFBF9 → #EDF2F3 → #DCE8EE`: the only background; stops at 0 / 0.55 / 1.
- **Surface** `#FFFFFF`: slabs, bubbles, cards, round icon buttons, the floating capsule.
- **Well** `#E7EEF1`: progress tracks, inactive bars, level tags, inner dividers.

### Accent discipline
- **Cobalt** `#2F66F6`: mic button, waveform bars, learner bubble, selected segment, today's bar, completion ticks, the one CTA.
- **Cobalt Soft** `#E4ECFF`: delta pill and small speaker button backgrounds.
- No green, red, amber or second hue anywhere. Improvement is shown in cobalt; corrections are shown with strikethrough grey, never red.

## 3. Typography & Hierarchy

| Role | Font | Size | Weight | Tracking | Use |
|---|---|---|---|---|---|
| Display | SF Pro | 36pt | 700 | −1.0 | Cover headline, two lines |
| Title | SF Pro | 30pt | 700 | −0.7 | Screen question, 1–2 lines |
| Figure | SF Pro | 52pt | 700 | −1.8 | Hero stat, followed by a tall pipe and unit |
| Lede | SF Pro | 17pt | 400 | 0 | Grey explanation under every title |
| Row Bold | SF Pro | 17pt | 600 | 0 | Left half of a pipe pair |
| Row Light | SF Pro | 17pt | 400 | 0 | Right half of a pipe pair |
| Section | SF Pro | 15pt | 400 | 0 | Group labels in tertiary |
| Bubble | SF Pro | 17pt | 400 | 0 | Conversation copy, line spacing +3 |
| Wordmark | SF Pro Rounded | 24pt | 800 | −0.4 | Lower-case brand only |

Principles: weight does the work, not size — hierarchy inside a row is purely semibold versus regular. Sentence case everywhere, no all-caps. Numerals use `.monospacedDigit()`. The rounded face appears only in the wordmark.

## 4. Component & Surface Craft

- **Pipe row**: white slab, 52pt tall, 16pt horizontal padding, 12pt radius. Bold term · 8pt · pipe (1.2pt wide, 18pt tall, Ink) · 8pt · light gloss. Optional trailing: cobalt tick and a 34×24pt level tag on Well with 7pt radius.
- **Floating capsule**: full capsule, 54pt tall (68pt in conversation), white, two shadows (`#1B3A57` 14% r18 y8 + 5% r2 y1). Search variant: magnifier, placeholder in tertiary, 38pt cobalt mic disc. Segment variant: three equal labels, selected one in a 42pt cobalt capsule. Mic variant: keyboard glyph, live waveform, 52pt cobalt mic disc.
- **Continue card**: the single cobalt slab — 104pt tall, 20pt radius, Cobalt → Cobalt Deep diagonal, white pipe pair at 19pt, white waveform with unplayed bars at 35%, 48pt white play disc.
- **Bubbles**: partner = white, 18pt radius, left aligned, optional 14pt grey translation line. Learner = cobalt, white text, a small replay waveform underneath. No tails. 48pt minimum opposite gutter.
- **Polish card**: white, 18pt radius, the only in-content shadow (`#1B3A57` 8% r16 y8). Cobalt sparkle label, struck-through grey original, then pipe pairs for each fix separated by a 1pt Well rule.
- **Primary CTA**: 58pt cobalt capsule, white 17pt semibold label + arrow, cobalt-tinted shadow 32% r18 y10. One per screen at most.

## 5. Layout, Spacing & Rhythm

- Screen margin 24pt for content; the floating capsule uses 16pt so it is visibly wider than the slabs.
- Title block starts 24pt under the top row; lede sits 8pt under the title.
- Section label 22pt above, 10pt below; slabs 10pt apart.
- Lists are allowed to run under the floating capsule; a 120pt mist fade softens the overlap.

## 6. Data, Media & Interactive States

- **Weekly bars**: 22pt-wide full-capsule columns, max 92pt tall, Well fill; today is solid cobalt with its value and weekday in cobalt/ink bold. Values sit above each bar in 12pt semibold.
- **Hero figure**: 52pt bold numeral, a 1.5×34pt pipe, then the unit in 17pt regular stacked on two lines ("minutes" / "spoken") — all three vertically centred; the pipe pair at display scale.
- **Skill rows**: 68pt slabs; pipe pair on top with delta (cobalt 13pt) and score (Ink 17pt bold) trailing; a 5pt capsule progress track in Well with a cobalt fill below.
- **Waveforms**: capsule bars 2.5–3pt wide with equal gaps; played portion cobalt, remainder Well (or white at 35% on cobalt).

## 7. Do's & Don'ts

**Do**
- Keep the gradient uninterrupted from status bar to home indicator.
- Write every list item as a pipe pair: one bold thing, one light thing.
- Dock exactly one floating capsule at the bottom of each screen.
- Reserve cobalt for the voice, the learner and today.

**Don't**
- Don't add borders, hairlines or drop shadows to slabs.
- Don't introduce a second accent hue, or use red for mistakes.
- Don't use system navigation bars, tab bars, `List` or grouped `Form` chrome.
- Don't replace the pipe with a dot, dash or slash — the vertical bar is the identity.
