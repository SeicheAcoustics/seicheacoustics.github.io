---
name: Seiche Acoustics
description: Anechoic Daylight architectural studio system for open-source 3D room acoustics simulation
colors:
  wave-cobalt: "#0b63ce"
  wave-cobalt-hover: "#084da3"
  wave-sky: "#76cbff"
  wave-tint: "#e6f2fe"
  source-amber: "#b34f00"
  source-gold: "#ffb55c"
  source-tint: "#fdf2e4"
  drafting-slate: "#f3f6fa"
  plotting-white: "#ffffff"
  vellum-subtle: "#e9eff6"
  graphite-ink: "#111821"
  graphite-elevated: "#1a232e"
  ink-secondary: "#3f4b59"
  ink-muted: "#566474"
  ink-on-dark-muted: "#b2c0cf"
  hairline-rule: "#d3dde8"
  strong-rule: "#b4c3d4"
typography:
  display:
    fontFamily: "Bricolage Grotesque, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "4.1rem"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Bricolage Grotesque, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Bricolage Grotesque, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Public Sans, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0em"
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    fontSize: "0.85rem"
    fontWeight: 500
    lineHeight: 1.6
    letterSpacing: "0em"
rounded:
  sm: "6px"
  md: "10px"
  lg: "14px"
  pill: "999px"
spacing:
  gutter-min: "20px"
  gutter-max: "40px"
  section-y: "88px"
  header-height: "72px"
components:
  button-primary:
    backgroundColor: "{colors.graphite-ink}"
    textColor: "{colors.plotting-white}"
    rounded: "{rounded.sm}"
    padding: "12px 20px"
  button-primary-hover:
    backgroundColor: "{colors.wave-cobalt}"
    textColor: "{colors.plotting-white}"
  button-secondary:
    backgroundColor: "{colors.plotting-white}"
    textColor: "{colors.graphite-ink}"
    rounded: "{rounded.sm}"
    padding: "12px 20px"
  preset-chip:
    backgroundColor: "{colors.plotting-white}"
    textColor: "{colors.ink-secondary}"
    rounded: "{rounded.pill}"
    padding: "5px 10px"
  preset-chip-active:
    backgroundColor: "{colors.graphite-ink}"
    textColor: "{colors.plotting-white}"
---

# Design System: Seiche Acoustics

## Overview

**Creative North Star: "Anechoic Daylight"**

Seiche's web presence is designed like a precision architectural drafting studio and acoustic test bench in natural daylight. Instead of dark-mode neon developer-tool tropes or sterile academic templates, it pairs cool drafting slate-white surfaces with deep graphite ink, fine structural hairlines, and Seiche's dual-channel brand colors—acoustic-wave cobalt/sky for listeners and wave propagation, resonant amber/gold for sound sources.

Because the Seiche desktop application ships in a bright, clean Qt workspace, the daylight web canvas allows product screenshots, interactive room diagrams, and technical documentation to feel native rather than pasted onto a dark background.

**Key Characteristics:**
- Cool architectural drafting slate-white ground with crisp plotting-paper white workbenches and hairline divisions.
- Dual-channel acoustic color grammar inherited from the Seiche hexagon logo: cobalt/sky for waves and listeners, amber/gold for sources and warnings.
- Engineered geometric display typography (`Bricolage Grotesque`) paired with calm `Public Sans` body copy and `JetBrains Mono` reserved strictly for telemetry, file formats, shortcuts, and CLI commands.
- Structured architectural layouts (specification ledgers, horizontal hairline strips, interactive canvas workbench, split narratives) in place of repetitive uniform icon-card grids.

## Colors

The palette is restrained and functional: cool neutral drafting grounds let dual-channel acoustic accents carry clear semantic meaning.

### Primary
- **Wave Cobalt** (`#0b63ce`): Primary interactive links, active TOC indicators, primary button hover state, listener markers, and wave-propagation lines.
- **Wave Sky** (`#76cbff`): Links and highlights on deep graphite dark surfaces (CLI panel and footer) and luminous canvas wave rings.

### Secondary
- **Source Amber** (`#b34f00`): Accessible high-contrast amber for sound-source indicators, wave-solver badges, and warning callout icons on light surfaces.
- **Source Gold** (`#ffb55c`): Warm amber accent for CLI prompts, dark-surface highlights, and active source halos on the interactive canvas.

### Neutral
- **Drafting Slate** (`#f3f6fa`): Primary page ground and sticky header tint.
- **Plotting White** (`#ffffff`): Elevated workbenches, documentation reading sheet, download matrix, and diagram plates.
- **Vellum Subtle** (`#e9eff6`): Instrument toolbars, table headers, and metadata footer strips.
- **Graphite Ink** (`#111821`): Primary text, primary CTA resting fill, terminal panels, and site footer ground.
- **Hairline Rule** (`#d3dde8`) & **Strong Rule** (`#b4c3d4`): Structural borders separating sections, columns, and table rows.

### Named Rules
**The Dual-Channel Rule.** Cobalt/sky always denotes listeners, wave propagation, and interactive navigation; amber/gold always denotes sound sources, wave-solver badges, and caution callouts. Never swap their semantic roles.

## Typography

**Display Font:** `Bricolage Grotesque` (fallback: system sans-serif)
**Body Font:** `Public Sans` (fallback: system sans-serif)
**Mono Font:** `JetBrains Mono` (fallback: `ui-monospace`, `Menlo`, `Consolas`)

**Character:** `Bricolage Grotesque` brings engineered architectural authority to headlines without coldness; `Public Sans` keeps long-form documentation effortless to scan at 65–72ch; `JetBrains Mono` anchors acoustic telemetry, file extensions (`.stl`, `.obj`, `.room`, `.mat`), keyboard shortcuts, and `SeicheCLI` flags.

### Hierarchy
- **Display** (700, `clamp(2.5rem, 4.6vw, 4.1rem)`, line-height `1.04`, tracking `-0.035em`): Hero thesis headline only.
- **Headline** (700, `clamp(1.9rem, 3.2vw, 2.75rem)`, line-height `1.1`, tracking `-0.03em`): Major landing-page section openers and `docs.html` page title.
- **Title** (700, `1.15rem`–`1.625rem`, line-height `1.25`): Subsection headings, ledger rows, and documentation `h2`/`h3`.
- **Body** (400, `1rem`, line-height `1.65`, measure `65–72ch`): Paragraphs, lists, and technical explanations.
- **Mono / Telemetry** (500, `0.75rem`–`0.9375rem`, `tabular-nums`): Live acoustic readouts, CLI commands, `<kbd>` keys, and option tables.

### Named Rules
**The Heading-First Rule.** Headings stand on their own weight—never place uppercase eyebrow or kicker labels above a heading.

## Layout

Content sits inside a `1220px` max-width container with responsive gutters (`clamp(20px, 4vw, 40px)`). The landing page alternates between cool drafting slate (`#f3f6fa`) and crisp plotting white (`#ffffff`) horizontal bands separated by `1px` hairlines (`#d3dde8`), varying density across an asymmetric `5fr / 7fr` hero, a full-width app screenshot plate with a 4-column hairline workflow strip, a `7fr / 5fr` engines-and-CLI split, a 3-column download matrix, and opposing narrative/diagram splits.

The documentation page (`docs.html`) uses a `240px` sticky left contents rail paired with a calm `70ch` reading column on a plotting-white sheet. Breakpoints adapt at `1024px` (stacking multi-column grids and switching docs TOC to a collapsible `<details>` drawer) and `720px` (switching primary navigation to an accessible toggleable dropdown).

## Elevation & Depth

Depth comes primarily from crisp `1px` architectural borders (`#d3dde8` and `#b4c3d4`) and tonal contrast between drafting slate and plotting white, supported by soft, realistic offset shadows reserved for primary workbenches and framed plates.

### Shadow Vocabulary
- **Sheet Shadow** (`box-shadow: 0 1px 2px rgba(20, 23, 26, 0.04), 0 14px 36px -10px rgba(20, 23, 26, 0.09)`): Specification ledgers, download matrix, diagram plates, and the documentation reading sheet.
- **Frame Shadow** (`box-shadow: 0 2px 6px rgba(20, 23, 26, 0.06), 0 24px 56px -14px rgba(20, 23, 26, 0.14)`): The hero interactive acoustic chamber workbench.

## Shapes

Controlled architectural precision: small `6px` radii on buttons, code blocks, callouts, and inline keys; `10px` on mid-scale panels (spec ledger, CLI terminal); `14px` on outer showcase frames (hero workbench, screenshot frame, download sheet, docs paper); and `999px` pills reserved exclusively for interactive material-preset toggle chips.

## Components

### Buttons
- **Shape:** Subtle architectural corner (`6px` radius).
- **Primary:** Deep graphite fill (`#111821`) with white text (`#ffffff`), `12px 20px` padding; transitions to Wave Cobalt (`#0b63ce`) with a subtle `1px` lift on hover.
- **Secondary:** Plotting white (`#ffffff`) with strong border (`#b4c3d4`) and graphite text; border darkens to `#111821` on hover.

### Preset Chips
- **Style:** Pill (`999px`), white background, `#b4c3d4` border, `5px 10px` padding, `0.78rem` semibold.
- **State:** Active chip (`aria-pressed="true"`) flips to solid `#111821` fill with white text.

### Callouts
- **Style:** Full `1px` border (never a one-sided accent bar), tinted surface (`#fdf2e4` / `#f3d1a8` for warnings; `#e6f2fe` / `#b8d8f8` for tips), `6px` radius, leading `19px` inline SVG icon.

### Navigation
- **Style:** `72px` sticky translucent drafting-slate bar (`rgba(243, 246, 250, 0.9)` with `12px` blur) and `1px` bottom hairline. Active page marked with a `2px` bottom Wave Cobalt underline; collapses into a toggleable dropdown below `720px`.

### Interactive Acoustic Chamber
- **Role:** Signature hero workbench on `index.html` combining a material-preset toolbar, a `16:10` interactive HTML5 Canvas 2D room polygon (draggable amber source and blue directional listener with live specular reflections and wave fronts), and a 4-cell tabular telemetry strip clearly labeled as a synthetic preview.

## Do's and Don'ts

### Do:
- **Do** pair icons side-by-side with headings rather than stacking rounded icon tiles above headings.
- **Do** use `font-variant-numeric: tabular-nums` and `JetBrains Mono` for acoustic telemetry, keyboard shortcuts, file formats, and CLI flags.
- **Do** label synthetic interactive preview metrics transparently and keep all product claims grounded in `PRODUCT.md`.
- **Do** keep the site plain static HTML/CSS/JS with zero build step.

### Don't:
- **Don't** place uppercase eyebrow/kicker labels above headings.
- **Don't** use gradient text, hard zero-blur offset shadows, or one-sided border bars on rounded callouts.
- **Don't** fall back to warm cream/beige backgrounds or generic uniform icon-card grids.
- **Don't** invent audio demos, benchmarks, or third-party testimonials.
