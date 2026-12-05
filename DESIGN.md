---
name: Mansurbek Satarov
description: A daylight crash-test bay and its log, for a researcher who breaks AI systems and an engineer who builds the rig.
colors:
  ink: "#141414"
  ink-2: "#4a4a47"
  ground: "#e9e7e1"
  ground-2: "#e0ddd5"
  calibration-white: "#f5f3ee"
  signal: "#f2c200"
  impact: "#d8382c"
typography:
  display:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(3.1rem, 8.2vw, 6rem)"
    fontWeight: 850
    lineHeight: 0.9
    letterSpacing: "-0.035em"
    fontVariation: "'wdth' 125"
  headline:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.4rem, 5vw, 4.25rem)"
    fontWeight: 850
    lineHeight: 0.95
    letterSpacing: "-0.035em"
    fontVariation: "'wdth' 125"
  subhead:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.6rem, 3vw, 2.25rem)"
    fontWeight: 800
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 118"
  title:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 2vw, 1.6rem)"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 115"
  lead:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15.5px"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    fontFeature: "'tnum' 1"
  osd:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    letterSpacing: "0.08em"
    fontFeature: "'tnum' 1"
rounded:
  none: "0px"
spacing:
  gutter-mobile: "24px"
  gutter-tablet: "40px"
  rail-gutter: "176px"
  heading-to-lead: "24px"
  lead-to-list: "56px"
  section-y: "96px"
  section-y-lg: "144px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
    rounded: "{rounded.none}"
    padding: "0 20px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "#111111"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 17.6px"
    height: "48px"
  button-secondary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
  button-icon:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    size: "48px"
  button-compact:
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 14px"
    height: "36px"
  input-underline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "12px 0"
  placard-open:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.ink}"
    padding: "24px 4px"
---

# Design System: Mansurbek Satarov

## Overview

**Creative North Star: "The Daylight Crash-Test Bay"**

The site is a test hall in daylight and the log kept beside it. A pale painted-concrete ground carries black ink, one committed test-yellow, and a single red reserved for the moment of impact. Everything reads as instrumentation: camera-frame corner marks, an on-screen display counting T+ milliseconds, a ruler running down the page, calibration stripes and quadrant targets. A live 3D bay sits behind the page and is seen only through deliberate windows; the reading columns stay opaque.

Density is that of a run sheet: rows divided by one-pixel ink rules, generous section air, no cards, no rounded corners, no tinted panels. Headings are expanded, heavy placards; body text is normal-width Archivo set for reading. Motion follows one law, a damped spring with mass, on a single axis.

The world explicitly refuses the category default of a dark space with glowing particles and cards, and its opposite, the white academic template.

**Key Characteristics:**
- Daylight concrete ground, black ink, test-yellow as the one signal field, red only for impact.
- Expanded heavy placard headings over normal-width body; tabular numerals on every date and timestamp.
- Square corners everywhere; structure from one-pixel ink rules, never from cards or shadows.
- Instrument marks (corner brackets, OSD readouts, T+ ruler, calibration stripe, quadrant target) carry data and state only.
- One persistent 3D bay behind the page, revealed through framed windows.
- Spring-damped, single-axis motion; reduced motion snaps to final state.

## Colors

A near-monochrome daylight palette with one committed signal and one emergency color.

### Primary
- **Test Yellow** (signal): the crash-test signal. Fills the whole contact field, an opened placard, the "run is still going" log mark, the rail needle, text selection, and the specimen's core. Used as a field or a state, never as a tint or gradient.

### Tertiary
- **Impact Red** (impact): the fracture. The red ring and point-light flash at the instant the specimen breaks. Nowhere else.

### Neutral
- **Ink Black** (ink): all text, every rule and border, primary buttons, focus rings, and the dark half of stripes and targets.
- **Concrete Grey** (ink-2): secondary text, meta lines, method lists, separators in slash lists. Holds AA on both grounds.
- **Painted Concrete** (ground): the page and the 3D bay's background and fog; the default surface for reading columns.
- **Bay Floor Grey** (ground-2): the alternate section surface (Rigs), one step darker than ground, to separate long sections without a border.
- **Calibration White** (calibration-white): the light half of the black/white calibration stripe, on the page and on the bay's wall.

### Named Rules
**The One Signal Rule.** Test Yellow is the only chromatic field. It appears as a solid fill marking a field or a state (current, open, selected), never as decoration, tint, or gradient.

**The Impact Only Rule.** Impact Red marks the moment of fracture and nothing else. It is not an error color, a link color, or an accent.

## Typography

**Display Font:** Archivo Variable (with Archivo, ui-sans-serif, system-ui fallback), loaded from `@fontsource-variable/archivo` with the width axis.
**Body Font:** the same family at normal width.

**Character:** one family, two postures. Headings stretch wide and heavy like stencilled placards on a test-hall wall; body text returns to normal width and regular weight for reading.

### Hierarchy
- **Display** (850, clamp(3.1rem, 8.2vw, 6rem), 0.9, width 125%): the name in the first viewport only.
- **Headline** (850, clamp(2.4rem, 5vw, 4.25rem), 0.95, width 125%): one per section ("What I test", "Test log", "Rigs I built"). The contact field runs it slightly larger.
- **Subhead** (800, clamp(1.6rem, 3vw, 2.25rem), width 118%): second-level groups inside a section (Education, Recognition).
- **Title** (800, clamp(1.25rem, 2vw, 1.6rem) to 1.75rem, width 115%): placard names for research areas and rigs. Plain log-row titles drop to bold 19px at normal width.
- **Lead** (400, 18px, 1.625): the sentence under each headline, Concrete Grey, capped at 60 to 62ch.
- **Body** (400, 15.5 to 17px, 1.625): row notes and details, capped at 56 to 62ch.
- **Label** (600, 14px): form labels, dates, stack headings. Dates and years are tabular.
- **OSD** (600, 12px, 0.08em, uppercase, tabular): camera on-screen display only: the T+ readout, captions inside bay windows, the scroll cue.

### Named Rules
**The Placard Rule.** Expanded width (115 to 125%) with weight 800+ and tight tracking is reserved for headings and placard names. Body copy is never stretched.

**The Tabular Clock Rule.** Every date, year, timestamp, and T+ value is set with tabular numerals.

**The OSD Rule.** Uppercase tracked 12px type belongs to the camera's on-screen display: readouts and captions inside a framed bay window. It never sits above a heading as a label.

## Layout

A single scrolling page in run order: hero bay, research, log, rigs, toolkit, contact. On desktop (lg, 1024px) a fixed 128px rail sits at the left edge, and every column aligns to a 176px left gutter that clears it; right padding is 64px. Below lg the gutter is 24px (40px from sm). Text columns cap at 1264px.

Sections breathe at 96px vertical padding, 144px from lg (128px for Toolkit). Inside a section the rhythm is fixed: headline, 24px, lead, 56px, ruled list. Rows inside lists pad 24 to 32px vertically. Log and Toolkit rows use a two- or three-column grid whose first column is 176px, echoing the rail gutter.

Research and Contact split into a 7/5 grid on desktop: the opaque reading column on the left, a transparent window onto the bay on the right (sticky in Research). On phones the window becomes a full-width band (42 to 46svh) between the intro and the list.

The nav is a fixed 56px bar, transparent over the hero and Painted Concrete at 95% with a faint ink rule once the hero has scrolled past.

## Elevation & Depth

The page is flat. There are no box shadows on any surface; separation comes from ink rules and the two ground tones. All depth lives in the 3D bay: a hemisphere light and one shadow-casting key light over a gridded floor before the calibration wall, with fog in the ground color so the bay dissolves into the page.

### Named Rules
**The Flat Page Rule.** Interface surfaces never cast shadows. If something needs to feel recessed or lifted, it is a window onto the bay or a change of ground, not a shadow.

**The Window Rule.** The bay is seen only through framed windows (the hero, the right column, phone bands), each marked with corner brackets. A window may be cut into a colored field with a mask (the contact window in Test Yellow). Reading columns are always opaque.

## Shapes

Square corners throughout (0px): buttons, inputs, markers, placards, windows. Borders are 1px ink for structure; 2px ink frames a window cut into a colored field and underlines form fields. Small square markers (10 to 13px) carry state: solid ink for current, solid yellow for live, dashed outline for past or inactive. The only circles are the quadrant target, the favicon that copies it, and the specimen's targets.

## Components

### Buttons
Square, 48px tall, semibold 15.5px, icon then label with a 10px gap.
- **Shape:** square (0px).
- **Primary:** Ink Black fill, Painted Concrete text, 20px side padding. One per action row.
- **Hover / Focus:** primary deepens to pure black and lifts 1px on the spring curve (0.2s, cubic-bezier(0.16, 1, 0.3, 1)). Focus is a 2px ink outline offset 3px, site-wide.
- **Secondary:** 1px ink outline, transparent, inverts to ink fill on hover. A 40px, 14px-text size is used inside opened placards.
- **Icon:** 48px square outline, same inversion; used for GitHub and LinkedIn in the hero.
- **Compact:** 36px outline button for the nav's CV link.

### Inputs / Fields
- **Style:** no box; a 2px ink underline, transparent fill, 17px text, 12px vertical padding. Labels sit above in 14px semibold.
- **Focus:** the underline holds and the field gains a 6% ink wash.
- **Disabled:** submit drops to 60% opacity while sending.

### Navigation
- **Top bar:** name in 800 at 112% width with the target mark, links in 15px medium with a ruled underline that darkens on hover, compact CV button at right. Links hide below md; the CV button stays.
- **Rail (desktop):** the page's T+ ruler. A 1px ink axis with minor ticks every 2% and major ticks every 10%; each section is a square marker with its name and its T+ ms value. The current section is solid ink and bold; others are dashed and turn yellow on hover. A yellow triangular needle tracks scroll with a damped spring.

### Ruled Lists
The system's only container. A list opens with a 1px ink rule above each row and closes with one below the last; rows never get backgrounds, cards, or radius. Grouped meta inside a row is joined with spaced slashes in Concrete Grey.

### Placards (signature)
Rigs are placards: a summary row (name, one-line summary, tabular year, a 36px square plus toggle) built on native details/summary. Hover warms the row to Painted Concrete; opened, the summary fills Test Yellow, the plus rotates away, and the run sheet (stack, detail, repository and demo buttons) opens below a faint rule.

### Camera Frame and OSD (signature)
Four 20px L-shaped hairline brackets mark the corners of every bay window. The OSD readout ("T+ 000.000 ms / Frame 00000 / 10 000 fps") sits in the hero's top-right corner and counts with scroll; captions inside windows name the specimen's state.

### Calibration Marks
A black/Calibration White stripe of 24px squares and the yellow/black quadrant target. They mark data, measurement and state (the bay wall, the specimen, the brand mark) and are never used as background decoration.

## Do's and Don'ts

### Do:
- **Do** separate content with 1px ink rules and the two ground tones (ground, ground-2).
- **Do** use Test Yellow as a solid field or a state fill: current, live, open, selected.
- **Do** set every date, year, and timestamp with tabular numerals.
- **Do** frame any view onto the 3D bay with corner brackets and keep the reading column opaque.
- **Do** move things with the damped spring (stiffness about 60, damping about 11; snappier for UI, about 90/14) on one axis, and snap to the end state under reduced motion.
- **Do** use the 1.75px square-cap 20px stroke icon family; brand marks stay filled.

### Don't:
- **Don't** use rounded corners, cards, tinted panels, or box shadows on interface surfaces.
- **Don't** use Impact Red for errors, links, emphasis, or anything but the fracture.
- **Don't** fall back to a dark space with glowing particles, or to a white academic template.
- **Don't** stretch body text or set paragraphs in the placard weight.
- **Don't** put uppercase tracked labels above headings; that type is reserved for the camera OSD.
- **Don't** use stripes or quadrant targets as decoration; they mark data and state only.
- **Don't** animate with bounce or overshoot for its own sake.
