# Bomyung Lee portfolio: design system

This file locks the design system. Any person or tool changing the site follows it.
Values live in `src/system/tokens.css`; this file says how to use them.

## Idea

Loud surface, strict skeleton. The language of gig posters and zines (grain, noise,
heavy type, one red) held together by three colours, two fonts, six type sizes and one tempo.
The bass is a signature, like a logo. Copy never explains it: every sentence is about design work.

## Colour

| Surface | Background | Text | Accent | Used for |
| --- | --- | --- | --- | --- |
| Black (`.surface-black`) | `--black` | `--white` | `--red` | Home, Graphic Archive, Contact |
| White (`.surface-white`) | `--white` | `--black` | `--red` | Work case studies, Bus Stop, Prototyping Lab, About |

- One red only (`--red`, sampled from the bass). No other hue on page backgrounds.
  A project's own colours appear inside its images only.
- Red on black: large text (Lead size and up), lines and marks only. Small red text on black fails contrast.
- No red background blocks. At most one red Boldonse element per screen.
- Red is for: my role, key numbers, links, highlighted insights, the current item.

## Type

| Role | Class | Font | Use |
| --- | --- | --- | --- |
| Display | `.t-display` | Boldonse | The name on the hero, and case study titles |
| Title | `.t-title` | Boldonse | Page and project titles |
| Mark | `.t-mark` | Boldonse | Setlist rows, one- or two-word section names, big numbers |
| Lead | `.t-lead` | Archivo 700 | The one sentence that carries a section, one-line summaries |
| Body | `.t-body` | Archivo 400 | Body text, max 66 characters a line |
| Small | `.t-small` | Archivo 400–500 | Captions, facts row, menu, buttons |

- Boldonse has one weight and no italic. Never fake bold or italic, never track it wide.
- Boldonse never sets body text, buttons, labels, menus or anything longer than two lines.
- Section headings: a Boldonse word ("Research") plus a Lead sentence in Archivo.
- Labels are sentence case. No small tracked capitals, no "01 /" numbering.
- Body text is left aligned.

## Space and layout

- 8px steps (`--s1` to `--s8`). Page side margin `--gutter`, widest content `--content`.
- Images take one of three widths: full bleed, wide (`--content`), or text width (`--measure`). Every image has a 14px caption.
- Square corners. No cards inside cards, no icon-card grids, no glass, no shadows on content.

## Motion

- One tempo: 120 BPM. Durations are notes of it: 1/16 (125ms) hover, 1/8 (250ms) small UI, 1 beat (500ms) page change.
- Ordinary UI eases out (`--ease-out`). Signature moments settle like a plucked string (`--ease-pluck`).
- Signature motions, and only these: string pluck with static (hero), tape-cut page change, stamp (titles), copier jitter (image hover).
  The record spin belongs to the Graphic Archive alone.
- Mostly, only what the visitor touches moves. Case studies add a small set that plays once when a part is reached,
  to pull the eye to what carries the story: section words stamp in, numbers count up, discarded ideas are struck
  through in order, images scan in with a red line, the question's red bar draws down, and a red playhead under the
  header shows reading progress. Body text never animates, and nothing else fades in on scroll.
- Content is never hidden without JavaScript and motion: hidden-until-reached states only apply under `html.motion-ok`.
- No scroll-jacking, no site-wide parallax.
- Reduced motion: static, jitter and stamp are switched off.
- Sound only on the hero strings, with an on/off control.

## Texture

- One faint grain layer (`.has-grain`).
- Halftone and copier treatment only on decoration: the hero, project covers, the About portrait.
- Evidence stays clean: UI screens, research material, prototype photos.

## Copy

- Plain and confident. Say what was done, for whom, and what changed. No filler adjectives
  (thoughtful, meaningful, expressive). No invented numbers, quotes or outcomes.
