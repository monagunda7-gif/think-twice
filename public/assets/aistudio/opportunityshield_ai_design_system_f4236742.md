---
name: "OpportunityShield AI"
description: "Premium fintech and cybersecurity light-mode design system for OpportunityShield AI, balancing authoritative deep navy typography with crisp royal blue actions and clear semantic risk indicators."
---

## Overview

OpportunityShield AI is an AI-powered scam detection platform that helps students, job seekers, and everyday users verify job offers and investment opportunities before sharing personal information or money. The design system combines **corporate clarity** with **fintech-grade trust** and **cybersecurity precision**.

- **Target Audience:** Students, early-career job seekers, and everyday consumers who may not be technical experts.
- **Emotional Tone:** Calm, protective, authoritative, and approachable—never alarmist or cluttered.
- **Visual Style:** Clean light-mode surfaces (pure white cards over a cool, very light grey canvas), deep navy typography (`#101D32`), royal blue primary actions (`#2563EB`), and restrained semantic risk indicators (emerald `#10B981`, amber `#F59E0B`, red `#EF4444`).

## Colors

The palette anchors on **Deep Navy** (`#101D32`) for high-contrast readability and **Royal Blue** (`#2563EB`) for primary interactive elements. Semantic status hues—**Emerald Green** (`#10B981`), **Amber Warning** (`#F59E0B`), and **Red Risk** (`#EF4444`)—are reserved strictly for verification states and risk levels, never used decoratively.

- **Light Canvas & Elevated Cards:** The page background uses a cool light grey (`surface: #F8FAFC`) so pure white cards (`surface-lowest: #FFFFFF`) lift cleanly without heavy drop shadows.
- **Accessible Risk Pairing:** Every status badge and alert pairs a soft tinted container (`safe-container`, `warning-container`, `danger-container`) with a high-contrast dark foreground (`on-safe-container`, `on-warning-container`, `on-danger-container`) plus an inline Lucide-style icon so color is never the sole signal.

```yaml
colors:
  royal-blue: "#2563EB"
  deep-navy: "#101D32"
  emerald-safe: "#10B981"
  amber-warning: "#F59E0B"
  red-risk: "#EF4444"
  primary: "#2563EB"
  on-primary: "#FFFFFF"
  primary-hover: "#1D4ED8"
  primary-container: "#EEF0FF"
  on-primary-container: "#002A78"
  surface: "#F8FAFC"
  surface-lowest: "#FFFFFF"
  surface-low: "#F1F5F9"
  surface-container: "#E2E8F0"
  on-surface: "#101D32"
  on-surface-variant: "#475569"
  outline: "#CBD5E1"
  outline-variant: "#E2E8F0"
  safe: "#10B981"
  on-safe: "#002113"
  safe-container: "#ECFDF5"
  on-safe-container: "#005236"
  warning: "#F59E0B"
  on-warning: "#2A1700"
  warning-container: "#FFFBEB"
  on-warning-container: "#855300"
  danger: "#EF4444"
  on-danger: "#1C1C1C"
  danger-container: "#FEF2F2"
  on-danger-container: "#B91A24"
```

## Typography

A three-role Google Font pairing balances clarity and technical precision:
- **Alata** (`headline`): Geometric sans-serif for display headings and page titles, projecting modern reliability.
- **Instrument Sans** (`body`): Neo-grotesque sans-serif for UI controls, body copy, and form labels with high legibility at small sizes.
- **Red Hat Mono** (`mono`): Monospace companion for risk scores, percentages, timestamps, and tabular figures (`tabular-nums`).

**Icons:** Use inline SVG **Lucide-style icons** (`viewBox="0 0 24 24"`, `fill="none"`, `stroke="currentColor"`, `stroke-width="1.75"`, `stroke-linecap="round"`, `stroke-linejoin="round"`). Do not load icon fonts or use emojis as icons.

```yaml
typography:
  display-lg:
    fontFamily: "Alata"
    fontSize: 44px
    fontWeight: 400
    lineHeight: 52px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Alata"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 40px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Alata"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 40px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Alata"
    fontSize: 24px
    fontWeight: 400
    lineHeight: 32px
    letterSpacing: -0.15px
  title-lg:
    fontFamily: "Instrument Sans"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-lg:
    fontFamily: "Red Hat Mono"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
  mono-md:
    fontFamily: "Red Hat Mono"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
```

## Layout & Spacing

The application uses two complementary layout structures:
- **Public & Auth Framing:** Landing, Login, and Registration pages use a centered max-width container (`1200px` for landing, `440px` card for auth) with generous vertical breathing room.
- **App Shell (Dashboard, Scam Checker, Scan Result, Scan History, Report a Scam):** Persistent left sidebar (`256px` width on desktop `lg:`, collapsible drawer on mobile) paired with a top utility header and a fluid main content area (`max-w-6xl`, `24px`–`32px` padding).

All spacing adheres to a strict `4px` / `8px` grid scale.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

Depth is achieved through **tonal surface layering** and **hairline borders** (`1px solid outline-variant`) rather than heavy drop shadows. White cards (`surface-lowest`) sit on the cool grey canvas (`surface`) with subtle, diffused ambient shadows (`0 1px 3px rgba(16, 29, 50, 0.05), 0 4px 12px rgba(16, 29, 50, 0.03)`).

## Shapes

Cards, inputs, and buttons use clean, approachable rounded corners. Nested elements step their radius down relative to their parent container.

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, reassuring, and restrained. Interactive controls respond immediately (`100ms`), while drawers and state panels enter with a smooth deceleration curve (`220ms`). All transitions respect `prefers-reduced-motion` and animate only `transform`, `opacity`, and `color`.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of Voice:** Clear, calm, and empowering. Explain risk in plain language without cybersecurity jargon (e.g., "Asks for an upfront training fee" instead of "Detected advance-fee social engineering vector").
- **Capitalisation:** Sentence case for headings, labels, and navigation items; title case only for proper nouns and product names.
- **Button Labels:** Action-oriented verb phrases (`Analyze Opportunity`, `Submit Scam Report`, `Create Account`, `Scan Another Offer`).
- **Demo Data & AI Honesty:** All pre-populated metrics, history rows, and sample scan results are clearly labeled as **Demo Data** or **Sample Scan**. Never claim live AI processing when displaying static/demo states; show realistic loading and empty states that clearly explain how an analysis works.
- **Numbers & Dates:** Use `tabular-nums` for all counts, risk scores (`86 / 100`), and dates (`Dec 4, 2026`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Alert** → `@components/alert.html` — `alert-info`
- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
