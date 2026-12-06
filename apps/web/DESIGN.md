---
name: Gatecrusher
description: A personal tool that reads a SoundCloud playlist and says, for every track, how its high-quality file can be had.
colors:
  bg: "#100f0e"
  surface-1: "#181614"
  surface-2: "#23201d"
  border: "#2e2a26"
  border-strong: "#766e61"
  text: "#f1ebdd"
  text-muted: "#a59d8d"
  text-faint: "#766e61"
  accent: "#ff4d24"
  brand: "#ff7a1a"
  ok: "#5fd39a"
  info: "#3fc1ec"
  warn: "#f6c915"
  danger: "#ff6f8f"
  drm: "#ff4040"
  manual: "#b79cff"
typography:
  stamp:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 800
    lineHeight: "1.75rem"
    letterSpacing: "0.01em"
    fontVariation: "'wdth' 125"
  name-lg:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 800
    lineHeight: "1.75rem"
    fontVariation: "'wdth' 112.5"
  name:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 800
    lineHeight: "1.5rem"
    fontVariation: "'wdth' 112.5"
  body:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: "1.25rem"
  control:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: "1.25rem"
  control-13:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: "1.25rem"
  body-13:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: "1.25rem"
  meta:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: "1rem"
  button-label:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: "1rem"
    letterSpacing: "0.07em"
    fontVariation: "'wdth' 112"
  label:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 700
    lineHeight: "1rem"
    letterSpacing: "0.07em"
    fontVariation: "'wdth' 112"
  label-caption:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.625rem"
    fontWeight: 700
    lineHeight: "0.75rem"
    letterSpacing: "0.07em"
    fontVariation: "'wdth' 112"
  count:
    fontFamily: "Courier Prime, ui-monospace, Courier New, monospace"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: "1.25rem"
    fontFeature: "'tnum'"
  data:
    fontFamily: "Courier Prime, ui-monospace, Courier New, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: "1rem"
    fontFeature: "'tnum'"
rounded:
  control: "3px"
  panel: "4px"
  record: "50%"
spacing:
  unit: "4px"
  control-gap: "8px"
  panel: "12px"
  gutter: "16px"
  dialog: "20px"
  gutter-wide: "24px"
components:
  button-primary:
    backgroundColor: "{colors.text}"
    textColor: "{colors.bg}"
    typography: "{typography.button-label}"
    rounded: "{rounded.control}"
    padding: "0 12px"
    height: "36px"
  button-primary-hover:
    backgroundColor: "#f1ebddd9"
    textColor: "{colors.bg}"
  button-secondary:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.text}"
    typography: "{typography.control}"
    rounded: "{rounded.control}"
    padding: "0 12px"
    height: "36px"
  button-secondary-hover:
    backgroundColor: "{colors.surface-1}"
    textColor: "{colors.text}"
  button-ghost:
    textColor: "{colors.text-muted}"
    typography: "{typography.control}"
    rounded: "{rounded.control}"
    padding: "0 12px"
    height: "36px"
  button-ghost-hover:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.text}"
  button-danger-ghost:
    textColor: "{colors.danger}"
    typography: "{typography.control}"
    rounded: "{rounded.control}"
    padding: "0 12px"
    height: "36px"
  button-danger-ghost-hover:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.danger}"
  input:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "0 12px"
    height: "36px"
  toggle:
    textColor: "{colors.text-muted}"
    typography: "{typography.body-13}"
    rounded: "{rounded.control}"
    padding: "0 10px"
    height: "32px"
  toggle-pressed:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.text}"
  nav-item:
    textColor: "{colors.text-muted}"
    typography: "{typography.control-13}"
    rounded: "{rounded.control}"
    padding: "0 12px"
    height: "36px"
  nav-item-hover:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.text}"
  nav-item-current:
    backgroundColor: "{colors.text}"
    textColor: "{colors.bg}"
  panel:
    backgroundColor: "{colors.surface-1}"
    textColor: "{colors.text}"
    rounded: "{rounded.panel}"
  dialog:
    backgroundColor: "{colors.surface-1}"
    textColor: "{colors.text}"
    rounded: "{rounded.panel}"
    padding: "20px"
    width: "448px"
  table-head:
    backgroundColor: "{colors.surface-1}"
    textColor: "{colors.text-muted}"
    typography: "{typography.label}"
    height: "36px"
  table-row-hover:
    backgroundColor: "{colors.surface-2}"
  column-tab-native:
    backgroundColor: "{colors.text}"
    textColor: "{colors.bg}"
    typography: "{typography.label}"
    height: "32px"
  column-tab-gate:
    backgroundColor: "{colors.info}"
    textColor: "{colors.bg}"
    typography: "{typography.label}"
    height: "32px"
  column-tab-buy:
    backgroundColor: "{colors.warn}"
    textColor: "{colors.bg}"
    typography: "{typography.label}"
    height: "32px"
  column-tab-on-disk:
    backgroundColor: "{colors.ok}"
    textColor: "{colors.bg}"
    typography: "{typography.label}"
    height: "32px"
  column-tab-none:
    textColor: "{colors.text}"
    typography: "{typography.label}"
    height: "32px"
  record:
    backgroundColor: "{colors.surface-2}"
    rounded: "{rounded.record}"
    size: "40px"
  record-sm:
    backgroundColor: "{colors.surface-2}"
    rounded: "{rounded.record}"
    size: "32px"
  status-swatch:
    size: "6px"
  empty-state:
    backgroundColor: "{colors.surface-1}"
    textColor: "{colors.text-muted}"
    typography: "{typography.body-13}"
    rounded: "{rounded.panel}"
    padding: "40px 16px"
---

# Design System: Gatecrusher

The project skill `.claude/skills/frontend-design/SKILL.md` is the source of truth for this design system and wins on any disagreement with this file or with `.impeccable/design.json`.

## Overview

**Creative North Star: "White Label"**

A white label is a promo record pressed with a blank paper label: black vinyl, off-white paper, a rubber stamp, a typewritten catalogue number, and a coloured sticker when the shop files it. The interface borrows exactly those five things and nothing else from the record shop. The page is warm vinyl black, the type is label paper, and every other colour is a piece of label stock that names one thing.

This is an Operate-mode tool: one person, in the evening, in a dim room, comparing playlists and working through tracks. It is dense and calm. A list is a table read down its columns, numbers line up, and controls stay standard. The world supplies the type, the palette, the density and one signature move (the label-tab column heads of the Playlists table). There is one loud colour, and it is kept for "this needs you".

Nothing here is drawn or photographed. The only shipped image is `app/icon.svg`, a hand-written SVG of the logo: three gate bars with an orange line through them. Covers are SoundCloud artwork loaded at runtime, and a missing cover is a blank label built from CSS. Image generation was not used.

**Key Characteristics:**
- Warm vinyl black with label-paper type; no blue-grey and no pure white.
- Colour is a name: paper is native, cyan is gate, yellow is buy, grey is none, green is on disk, pink-red is failed, red-orange is "Needs you". (The Playlists table adds two of the owner's own: an orange Tracks column and a red DRM column.)
- Two voices: wide stamped capitals for names of things, a typewriter for anything counted or copied.
- Records are round; everything else has 3px or 4px corners.
- Hairline borders carry structure; the only shadow is under a dialog.
- Dense rows, no horizontal page scroll, and no number hidden at any width.

## Colors

A warm near-black ground, one warm off-white, and eight saturated label-stock colours that each mean one thing.

### Primary
- **Label Paper** (`text`): primary text, the primary action's fill, the current nav item's fill, and the colour of **native**. This is the brand colour; shadcn's `--primary` points at it.

### Secondary
- **Needs-You Red-Orange** (`accent`): the "Needs you" badge (swatch and word) and the needs-you segment of the run bar's progress strip. Nothing else.

### Tertiary
- **Gates Orange** (`brand`): the line through the gates in the logo, and the Tracks column of the Playlists table (tab, tint, count, swatch). Nothing else: it sits close to the accent.
- **Gate Cyan** (`info`): gate, running, and the focus ring.
- **Buy Yellow** (`warn`): buy, retryable, the text caret, the text selection, and the system status banner's alert icon.
- **On-Disk Green** (`ok`): downloaded, on disk, a setting that is set, a connected account.
- **Failed Pink** (`danger`): failed, error messages, destructive actions.
- **DRM Red** (`drm`): the DRM column of the Playlists table, and nothing else; a true red the owner asked for. A DRM-protected track in the tracks table is still Manual Violet.
- **Manual Violet** (`manual`): manual tracks.

### Neutral
- **Vinyl Black** (`bg`): the page and the nav; also the ink on a coloured tab, on the primary button and on the current nav item. At 80% it is the scrim behind a dialog.
- **Sleeve** (`surface-1`): panels, tables, dialogs, the status banner.
- **Sleeve Raised** (`surface-2`): row hover, inputs, secondary buttons, pressed toggles, skeleton blocks, code chips.
- **Groove** (`border`): 1px hairlines between rows and around panels.
- **Edge** (`border-strong`): the 1px edge of anything that can be clicked or typed in, the dashed edge of an empty state, the ring around a record.
- **Paper Muted** (`text-muted`): secondary text, metadata, zeros, placeholders, inactive nav items.
- **Paper Faint** (`text-faint`): the same value as Edge. Swatches for "none" and "cancelled", the cancelled segment of the progress strip, and two quiet 12 to 16px icons in the playlist picker (the search glyph in its field, the lock beside "Private"). Never text.

### Named Rules
**The One Loud Colour Rule.** The accent is "Needs you" and nothing else. The primary action is not accent: it is a paper label, ink on paper.

**The Colour Is A Name Rule.** A colour means the same thing on every page, and it never appears without its word. A track's classification or a job's status is always the one status badge. Paper is native, cyan is gate, yellow is buy, grey is none, green is on disk. The Playlists table's orange Tracks column and red DRM column are the owner's choice and belong to that table only: a DRM-protected track's own badge stays Manual Violet.

**The Tint Rule.** A colour laid behind numbers is a 5 to 8% tint of that colour (7% for the orange, green and red columns of the Playlists table), never the solid colour. Solid label stock is for a tab, a 6px swatch, or a segment of the progress strip.

**The Tokens Only Rule.** Components use the named tokens. Tailwind's default palette is removed in `globals.css`, so a colour that is not a token does not exist. `app/icon.svg` is the one file that writes hex values out, because an SVG file cannot read the variables; its black and grey are the logo's own, and its orange is `brand`.

## Typography

**Display Font:** Archivo, variable, with its width axis (fallback `ui-sans-serif, system-ui, sans-serif`)
**Body Font:** Archivo at normal width
**Label/Mono Font:** Courier Prime 400 and 700 (fallback `ui-monospace, "Courier New", monospace`)

**Character:** One family does two jobs by changing width: stretched and heavy it is a rubber stamp, at normal width it is a plain reading face. Courier Prime is the typed catalogue number beside it. Both load through `next/font/google`.

### Hierarchy
- **Stamp** (800, width 125%, 24px / 28px, 0.01em, capitals): page titles and error-page titles.
- **Name, large** (800, width 112.5%, 20px / 28px, own capitals): a name the user or SoundCloud wrote, as the title of its page (a playlist's title).
- **Name** (800, width 112.5%, 16px / 24px, own capitals): dialog titles.
- **Body** (400, 14px / 20px): the base size. Row titles are 14px at weight 600 in the Playlists table and 13px in the tracks table.
- **Control** (500, 14px / 20px; 13px on the wide nav rail and small buttons): the text of secondary, ghost and danger buttons and of nav items.
- **Body 13** (400, 13px / 20px): descriptions, table cells, notices, messages. Lines of prose are capped at `max-w-prose`.
- **Meta** (400, 12px / 16px): the second line of a row (owner, artist), written-out reasons.
- **Button label** (700, width 112%, 12px, 0.07em, capitals): the primary button only.
- **Label** (700, width 112%, 11px / 16px, 0.07em, capitals): column heads and section headings.
- **Label caption** (700, width 112%, 10px / 12px, 0.07em, capitals): number-column heads below 1280px and the "Sort" label on a phone.
- **Count** (Courier Prime 700, 16px / 20px, tabular): the three numbers of a playlist row, each in its column's colour. A zero drops to weight 400 and Paper Muted.
- **Data** (Courier Prime 400, 12px / 16px, tabular): durations, sizes, step names, URLs, timestamps, counts inside a toggle. The header totals line is the same face at 13px.

### Named Rules
**The Two Voices Rule.** Anything read as words is Archivo. Anything counted or copied is Courier Prime, with tabular figures when it sits in a column.

**The Stamp Or Name Rule.** A name the product gave (a page, a column, a section) is stamped in capitals. A name someone else wrote (a playlist, a dialog about one) is wide and heavy but keeps its own capitals.

**The Capitals Are Short Rule.** The 10px and 11px sizes are for capitals only, and capitals are for labels of a few words. A sentence is 13 or 14px in sentence case.

## Layout

The shell is a navigation rail and one column of content. Below 640px the nav is a fixed 56px bottom bar; from 640px it is an 80px rail with the label under each icon; from 1024px it is a 208px rail with the label beside the icon. Content is centred with a 1400px maximum, 16px gutters, and 24px gutters from 1024px. Tables take the full content width.

Spacing sits on a 4px grid. The recurring steps are 8px between controls, 12px inside panels and table edges, 16px and 24px for gutters, and 20px inside a dialog. A page header is followed by 20px; stacked blocks on a page are 12 to 16px apart.

Density is deliberate. Controls are 36px high, with a 32px small size. Track rows are 36px at minimum and playlist rows are 56px from 768px up. Breakpoints are Tailwind's defaults (640, 768, 1024, 1280px), and layouts change at those widths by hiding low-priority table columns and folding their content into the title cell, never by scrolling sideways.

Things that change state keep their place: the Cancel button is always rendered, a sort arrow never moves its label, a notice line exists in every state, and a skeleton has the header and row heights of the table it stands in for.

## Elevation & Depth

The system is flat. Depth is three steps of warm black (page, panel, raised) separated by 1px hairlines. Panels do not cast shadows, and neither do buttons, rows or tabs.

### Shadow Vocabulary
- **Overlay** (`box-shadow: 0 25px 50px -12px rgb(0 0 0 / 0.25)`): the dialog only, over an 80% Vinyl Black scrim.

### Named Rules
**The Borders Over Shadows Rule.** A surface is separated by a hairline and a tone, not by a shadow. A shadow means the thing floats over the page, and only an overlay does.

## Shapes

Records are round; everything else is square with a softened corner. Controls (buttons, fields, toggles, nav items, code chips, skeleton bars) have 3px corners. Panels (tables, dialogs, empty states, the run bar) have 4px corners. Nothing is a pill.

A cover is cut as a record: a circle with a 1px Edge ring and a 6px spindle hole in Vinyl Black at its centre, 40px in a playlist row and 32px in a track row. A missing cover is a blank white label of the same size: a paper disc over fine concentric grooves, made from two radial gradients (`disc-blank`). The one place a cover is square is the "From my SoundCloud" picker, where a playlist is chosen by its sleeve; there a missing cover is a plain square sleeve holding a blank record.

A swatch that keys a colour to a word is a 6px square. The progress strip is a 6px square-ended bar. Borders are 1px. Nothing is rotated.

### Named Rules
**The Round Is A Record Rule.** A filled circle is only ever a record or its spindle hole. A colour swatch is a square, and a control is never a pill.

## Components

Controls are standard and quiet: they look like what they are, and the world shows in their type and colour, not in their shape.

### Buttons
- **Shape:** softly squared (3px), 36px high with 12px side padding; small is 32px with 10px and 13px text; icon-only is 36px square. Icons are 16px line icons.
- **Primary:** Label Paper fill with Vinyl Black ink, in the button label voice (12px wide capitals). One per view.
- **Secondary (the default):** Sleeve Raised fill with a 1px Edge border and paper text at 14px, weight 500. Everything that is not the primary action, including the safe choice in a confirm dialog.
- **Ghost:** Paper Muted text and no edge. Icon buttons and Cancel beside a primary.
- **Danger ghost:** Failed Pink text. When it stands beside a secondary button it gains a 1px border of Failed Pink at 40%.
- **Hover / Focus:** a 150ms ease-out colour change. Primary drops to 85% paper; secondary drops to Sleeve; ghost and danger ghost gain a Sleeve Raised fill. Focus is the global ring: a 2px Gate Cyan outline, offset 2px. Disabled is 50% opacity.

### Toggles
- **Style:** a row of 32px buttons with `aria-pressed`, 3px corners, 13px text. Unpressed is Paper Muted with a transparent border; pressed is Sleeve Raised with an Edge border and paper text.
- **Use:** the classification filter above the tracks table (each with its count in Courier Prime) and the source switch in the Add playlist dialog.

### Status badge
- **Style:** a 6px square swatch, then the word at 13px. One component and one mapping for every classification and job status. An optional detail follows the word in Courier Prime 12px.
- **Mapping:** Native (paper swatch, paper word), Gate (cyan, paper), Buy (yellow, yellow), No download (faint, muted), Queued (muted, muted), Running (cyan, cyan, pulsing), Needs you (accent, accent, pulsing), Downloaded (green, green), Manual (violet, violet), Failed (pink, pink), Cancelled (faint, muted).
- **Motion:** the pulse on Running and Needs you is the only looping animation (opacity to 50% and back over 2s).

### Panels
- **Corner Style:** 4px.
- **Background:** Sleeve on Vinyl Black.
- **Shadow Strategy:** none; see Elevation & Depth.
- **Border:** 1px Groove. Lists inside a panel are divided by the same hairline.
- **Internal Padding:** 12px by 10px for a bar or list item, 16px for an error or settings block.
- **Empty state:** the same panel with a dashed Edge border, 40px of vertical padding, one centred sentence in Paper Muted, and the action that fills it. On the empty Playlists page that action is the paste field itself.
- **Error state:** what failed in 14px weight 500, the message in Paper Muted, a small Retry button, and the technical detail collapsed in a Courier Prime block.

### Inputs / Fields
- **Style:** 36px high, Sleeve Raised fill, 1px Edge border, 3px corners, 14px paper text, placeholder in Paper Muted. A URL field is Courier Prime at 13px. The caret is Buy Yellow. Checkboxes are native, 16px, tinted Label Paper.
- **Focus:** the global Gate Cyan ring.
- **Error / Disabled:** an invalid field takes a Failed Pink border, with the message below it in Failed Pink at 13px. Disabled is 50% opacity.

### Navigation
- **Style:** Vinyl Black with a hairline on its content side. Two sections, each an icon with its label at every width.
- **Typography:** 13px weight 500 in sentence case on the wide rail; 10px capitals at weight 600 with 0.07em tracking on the narrow rail and the bottom bar.
- **States:** inactive is Paper Muted; hover is Sleeve Raised with paper text; the current page is a paper block with ink text and `aria-current="page"`. A page opened from another keeps its parent lit.
- **Mark:** the logo (three gates in Edge, the line in Gates Orange) on a 40px Sleeve tile with a Groove hairline, at the top of both rails; absent on the bottom bar. No written wordmark.

### Page header
The title stamped at 24px, one Paper Muted line under it (what the page is, or its live totals in Courier Prime), and the page's one primary action at the right, wrapping below on a phone. A page about one named thing swaps the stamp for the large name voice and adds a quiet back link above it.

### Tables
- **Frame:** a panel. Heads are 36px, sticky, in the label voice and Paper Muted. Rows are divided by a hairline and take Sleeve Raised on hover.
- **Sorting:** a sortable head is a button inside a header that carries `aria-sort`; the active head turns paper and shows a 12px arrow whose space is always reserved.
- **Cells:** 13px. Titles truncate with a `title` attribute. Mono for anything counted or copied. A reason is written out under the title in Meta size, never only in a tooltip.
- **Responsive:** columns hide at 640, 768 and 1024px, and their content joins the title cell's second line.

### Dialog
A Sleeve panel, 448px at most and 16px clear of the viewport edge, 20px padding, the Overlay shadow, an 80% Vinyl Black scrim, and a 32px ghost close button at the top right. The title is in the name voice, the description 13px Paper Muted. Actions sit at the right, stacked with the main action on top on a phone.

### Links
An inline link is paper text with an underline offset 2px. Its hover turns Gate Cyan. A quiet link (back, re-check) is Paper Muted and turns paper on hover.

### The Playlists table (signature)
- **Three numbers for every playlist at every width:** Tracks, On disk (with its size beneath in 11px Courier Prime), DRM (tracks a download attempt found to be streamed DRM-protected only; 0 until the playlist has been run).
- **One grid template** shared by the header and every row, so the numbers line up down the page whatever the title's length. Numbers are right-aligned Count type with thousands separators.
- **Label tabs:** the column heads are 32px tabs of solid label stock with ink text: Gates Orange for Tracks, On-Disk Green for On disk, DRM Red for DRM. Tabs are separated by a 2px Sleeve gap. The same colour runs down each column as a tint, and a count above zero is set in it. A tab dims to 85% opacity on hover (it never brightens past the palette), and its focus ring is drawn inside it in ink.
- **Sorting:** first click sorts numbers largest first (titles A to Z), the second flips, the third returns the server's order.
- **Below 768px** there is no header: the cover, title and owner, then the three counts as a strip of number over a 10px caption keyed by a colour square, with the delete button at the end of the strip. Sorting becomes a "Sort" menu whose options say the direction.
- **The row is the link:** the title is the anchor, stretched over the row; only the delete button sits above it.

### Run bar and "Needs you"
- **Run bar:** a panel holding the playlist's primary button, its secondary actions, and a 6px progress strip segmented in status colours (green, violet, pink, faint, accent, cyan, and cyan at 40% for queued) with the same facts in a Courier Prime line beside it.
- **Paused tracks:** a panel list above the tracks table under its own "Paused" section heading. Each item is the Needs you badge, "artist — title", the instruction in paper, the step in Courier Prime, and a 192 by 120px screenshot thumbnail. The accent stays in the badge; the item has no accent fill and no accent edge.

## Do's and Don'ts

### Do:
- **Do** build with the tokens only, and give every colour its word: a track's classification or a job's status is a 6px square swatch plus a label, through the one status badge.
- **Do** keep the accent for "Needs you" and make the single primary action of a view the paper button.
- **Do** stamp product names in wide capitals (`type-stamp`, `type-label`) and set anything counted or copied in Courier Prime with tabular figures.
- **Do** use 3px corners on controls and 4px on panels, and separate surfaces with a 1px hairline.
- **Do** give every data view its empty, loading, error and populated states, with a skeleton that has the real header and row heights.
- **Do** keep every number visible at 375, 768 and 1280px by restacking, and keep the page free of horizontal scroll.
- **Do** keep motion to 150ms ease-out on hover, focus and expand; `prefers-reduced-motion` is honoured globally.
- **Do** register any new text size or radius with tailwind-merge in `lib/utils.ts` in the same change.

### Don't:
- **Don't** use the accent for a primary action, a link, a border or decoration.
- **Don't** set text in Paper Faint; zeros and placeholders are Paper Muted.
- **Don't** make a pill or a round colour dot. A filled circle is a record or its spindle hole.
- **Don't** put a shadow on anything but an overlay, and don't use hard offset shadows at all.
- **Don't** use gradients as decoration, glass, or gradient text. The grooves of the blank label are the only gradient in the system.
- **Don't** add a looping animation beyond the Running and Needs you pulses, or rotate anything.
- **Don't** build a card grid of stat tiles with icons, a row of loose metadata chips beside a title, or a coloured stripe down one side of a box.
- **Don't** put a small caps line above a heading. A label-voice heading is the heading of its own section.
- **Don't** push the record shop further than vinyl, paper, stamp, typewriter and sticker: no paper texture, no crate or sleeve illustration, no skeuomorphic knobs.
- **Don't** use emoji as icons, or write a sentence in capitals.
- **Don't** put a middle dot, bullet or pipe between pieces of information. Set them apart with space, a comma in a sentence, or brackets around a qualifier.
