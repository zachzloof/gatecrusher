---
name: frontend-design
description: Design system and UI rules for the Gatecrusher web app (the "White Label" look - vinyl black, label-paper type, label-stock colours, records for covers). Use when creating or changing any page, component, table, status display, or the "Needs you" pattern in apps/web.
---

# Frontend design

## When to use

Any work in `apps/web` that renders something: new pages, components, tables, states, colours, copy. Read this before writing JSX, and run the component checklist at the bottom before calling UI work done.

This file is the source of truth for the design system. `apps/web/PRODUCT.md`, `apps/web/DESIGN.md` and `.impeccable/design.json` (written for the impeccable plugin) describe the same system; where they disagree with this file, this file wins and they get corrected.

## Direction: White Label

A white label is a promo record pressed with a blank paper label: black vinyl, off-white paper, a rubber stamp, a typewritten catalogue number, and a coloured sticker when the shop files it. The app borrows exactly that, and nothing else from the record shop:

- **Vinyl black and label paper.** A warm black page, warm off-white type. No blue-grey, no pure white.
- **Label-stock colours that do a job.** Every colour is the name of something (gate, buy, on disk, failed). Colour is never decoration.
- **Two voices.** Wide stamped capitals for names of things (Archivo, stretched), a typewriter for anything counted or copied (Courier Prime).
- **Records are round, everything else is square.** A cover is cut as a record with a spindle hole. Controls and panels have 3–4px corners. Nothing is a pill.

It is a tool used in the evening in a dim room, usually beside the music it is about. Dense, calm, legible at a glance; one loud colour, kept for "this needs you".

**Avoid the template look:** no gradient hero, no glass, no gradient text, no card grid of stat tiles with icons, no pills, no emoji as icons, no small caps "kicker" line above a heading, no coloured stripe down one side of a box, no hard offset shadows, no default shadcn theme left untouched. And do not push the record-shop idea further than the list above: no fake paper texture, no crate or sleeve illustrations, no skeuomorphic knobs.

## Design tokens

Defined as CSS variables in `apps/web/app/globals.css`, mapped into the Tailwind theme (`@theme inline`), with shadcn's variables pointed at them. Components use tokens only: no raw hex, no arbitrary Tailwind colour values.

| Token | Value | Use |
| --- | --- | --- |
| `--bg` | `#100f0e` | page; ink on a coloured tab or the primary button |
| `--surface-1` | `#181614` | panels, tables, dialogs |
| `--surface-2` | `#23201d` | row hover, inputs, secondary buttons, skeleton blocks |
| `--border` | `#2e2a26` | hairlines between rows and around panels (1px, never heavier) |
| `--border-strong` | `#766e61` | the edge of anything you can click or type in (3:1 on every surface) |
| `--text` | `#f1ebdd` | label paper: primary text, the primary action, **native** |
| `--text-muted` | `#a59d8d` | secondary text, metadata, zeros, placeholders |
| `--text-faint` | `#766e61` | decoration only (a swatch, a groove, a small icon beside a word that says the same thing). **Never text**: it is below 4.5:1 |
| `--accent` | `#ff4d24` | **Needs you**, and nothing else |
| `--brand` | `#ff7a1a` | the orange line through the gates in the logo (`app/icon.svg`), and the **Tracks** column of the Playlists table. Nothing else: it sits close to the accent, so the two never share a view's status vocabulary |
| `--ok` | `#5fd39a` | downloaded, on disk |
| `--info` | `#3fc1ec` | **gate**, running (queued work is `info/40` in the progress strip), the focus ring, an inline link on hover |
| `--warn` | `#f6c915` | **buy**, retryable, a warning icon in the status banner, text selection and the text caret |
| `--danger` | `#ff6f8f` | failed, destructive |
| `--drm` | `#ff4040` | the DRM column of the Playlists table, and nothing else. A true red, asked for by the owner (2026-12-06) because `danger` reads pink |
| `--manual` | `#b79cff` | manual tracks |

Rules:

- **The accent is only ever "Needs you".** The primary action is not accent: it is a paper label (`bg-text text-bg`).
- Status is never colour alone: always a word beside it.
- Text is at least 4.5:1 on its surface; every token above except `--text-faint`, `--border` and `--border-strong` passes on all three surfaces. Text on a coloured tab or the primary button is `text-bg` (ink).
- A colour used as a fill behind numbers is a tint of 5–8% (`bg-info/8`), never the solid colour.

## Typography

Fonts come from `next/font/google` in `app/layout.tsx` (approved by the owner on 2026-12-05; do not add another family without asking).

- **Archivo** (variable, with its width axis) for everything read as words: `font-sans`.
- **Courier Prime** (400, 700) for everything counted or copied: counts, durations, file sizes, step names, URLs, timestamps, environment variable names: `font-mono`, always with `tabular-nums` in a column.

Three utilities carry the voice; use them instead of assembling the properties by hand (one exception follows the table):

| Utility | What it is | Where |
| --- | --- | --- |
| `type-stamp` | width 125%, weight 800, capitals | page titles (`text-2xl`), error-page titles |
| `type-label` | width 112%, weight 700, capitals, `0.07em` tracking | column heads, section labels, the primary button; always with `text-label` (11px) or `text-caption` (10px), `text-xs` on the button |
| `font-extrabold font-stretch-semi-expanded` | wide and heavy, **keeps its own capitals** | a name the user or SoundCloud wrote: the playlist title on its page, dialog titles |

The exception: a 10px caption that must fit a very narrow slot (the nav labels below 1024px, the count captions of a phone playlist row) is `text-caption font-semibold tracking-label uppercase` at normal width, because the 112% width of `type-label` does not fit there.

Scale: 10 (`text-caption`) / 11 (`text-label`) / 12 (`text-xs`) / 13 (`text-13`) / 14 (`text-sm`) / 16 (`text-base`) / 20 (`text-xl`) / 24 (`text-2xl`). The two smallest are for capitals only. Body copy is 13–14px in sentence case: capitals are for labels of a few words, never for a sentence.

`lib/utils.ts` tells tailwind-merge about `text-caption`, `text-label`, `text-13`, `rounded-control`, `rounded-panel` and `tracking-label`. Add any new size there in the same change, or `cn()` will drop it next to a text colour.

## Spacing, shape, motion

- 4px grid. Density is a feature: track rows about 36–40px, playlist rows 56px. Page gutters 24px from 1024px, 16px below.
- Radius: `rounded-control` (3px) for controls, `rounded-panel` (4px) for panels. `rounded-full` is for records only.
- Borders over shadows. Shadows only on overlays (dialog, popover).
- A swatch that keys a colour to a word is a **6px square**, not a dot.
- Motion: 150ms ease-out on hover, focus and expand. The only looping animations are the running-status swatch and the "Needs you" pulse. `prefers-reduced-motion` is respected globally in `globals.css`.

## App shell

- **Nav** (`components/nav.tsx`): bottom bar below 640px, an 80px rail to 1024px, a 208px rail above. **Every width shows the label**, not only the icon. The current page is a paper block (`bg-text text-bg`) and carries `aria-current="page"`; a page opened from another (Connect, from Settings) keeps its parent lit. Sections: Playlists, Settings. (Buy list, Manual list and Evals were removed on 2026-10-07; a track's store or gate link is the **HQ Download** column of the tracks table.)
- **Logo** (`app/icon.svg`, and `apps/desktop/build/icon.png` for the installer): three grey gate bars with an orange line through them. The owner went back to it from a record mark on 2026-12-06; do not redraw it. It keeps its own cooler black and grey, written out as hex.
- **Nav mark** (`GatesMark` in `components/nav.tsx`): the same logo at the top of the rail, 40px, on a `surface-1` tile with a `border` hairline, bars in `border-strong` and the line in `brand`; `role="img"` named "Gatecrusher". There is **no written wordmark**: the owner did not like the "Gatecrusher" stamp there (2026-12-06). Absent on the phone bottom bar. Nothing in the app is rotated.
- **Page header** (`components/page-header.tsx`): the title in `type-stamp text-2xl`, one muted line under it (what the page is, or its live totals), and the page's one primary action on the right. No line above the title.
- A persistent **Needs you** counter belongs in the nav, in accent, visible from every page when above zero. (Not built yet: it comes back with the paused browser mode.)
- Content max-width 1400px; tables use the full width.

## Buttons and fields

One primary action per view. Variants in `components/ui/button.tsx`:

| Variant | Look | Use |
| --- | --- | --- |
| `primary` | paper fill, ink text, `type-label` (with `font-bold` spelled out) | the single primary action |
| `secondary` (default) | `surface-2` fill, `border-strong` edge | everything else, including the safe choice in a confirm dialog |
| `ghost` | muted text, no edge | icon buttons, Cancel beside a primary |
| `danger-ghost` | danger text | destructive; add `border border-danger/40` when it stands beside a secondary button |

Inputs and selects: `surface-2` fill, `border-strong` edge, placeholder in `--text-muted`, text caret in `--warn`. A URL field is `font-mono`.

## Status vocabulary

One `StatusBadge` component, one mapping, used for every track classification and job status: a 6px square swatch and the word. (Settings and the SoundCloud account line are not statuses of a track: they say Set / Not set / Connected with a line icon and the word.)

| Status | Label | Swatch | Text |
| --- | --- | --- | --- |
| `native` | Native | text (paper) | text |
| `gate` | Gate | info | text |
| `buy` | Buy | warn | warn |
| `none` | No download | faint | muted |
| `QUEUED` | Queued | muted | muted |
| `RUNNING` | Running | info, pulsing | info |
| `WAITING_FOR_HUMAN` | Needs you | accent, pulsing | accent |
| `SUCCEEDED` | Downloaded | ok | ok |
| `MANUAL` | Manual | manual | manual |
| `FAILED` | Failed | danger | danger |
| `CANCELLED` | Cancelled | faint | muted |

The Playlists table's columns keep to the same meanings, so green = on disk on every page. Two columns are the owner's own choice of colour (2026-12-06) and mean something only in this table: orange (`brand`) = how many tracks, and red (`drm`) = DRM. On the playlist's own page a DRM-protected track is still a **Manual** track, in violet, with "DRM protected" written under it; do not turn that badge red to match.

## The Playlists table

`components/playlists-view.tsx`, with its pure helpers in `lib/playlists-view.ts`. This is the signature screen; keep these properties when changing it.

- **Three numbers for every playlist, at every width:** Tracks, On disk (with its size), DRM. Never hide one to make room. (The owner cut it from six on 2026-12-06: the per-classification counts live on the playlist's own page, as its filter tabs.) DRM is the number of tracks whose latest download attempt found SoundCloud only streams them DRM-protected, so it is 0 until a playlist has been run.
- **One grid template** shared by the header and every row (`TABLE_COLUMNS`), so the numbers line up down the page whatever the title's length. Numbers are right-aligned Courier Prime bold with `tabular-nums` and thousands separators (`formatCount`). A count above zero is in its column's colour (`text-brand`, `text-ok`, `text-danger`). A zero is regular weight and muted, so the eye skips it; it is still text, so `text-text-muted`, never faint.
- **Column heads are label tabs:** solid label-stock colour with ink text: orange for Tracks, green for On disk, red for DRM. The same colour runs down the column as a 7% tint.
- **Sorting:** every head is a button with `aria-sort`. First click sorts numbers largest first (titles A–Z), the second flips, the third returns the server's order (last read first). The sort arrow sits clear of the label so the label never moves.
- **Below 768px** there is no header: each row is the cover, title and owner, then the three counts as a strip of number over caption with the delete button at its end, each caption keyed by its colour square, the on-disk size under its caption. Sorting becomes a "Sort" menu whose options say the direction ("Most on disk", "Most DRM"). No horizontal scroll.
- **The row is the link.** The title is the `<a>` (so its accessible name is just the title) and is stretched over the row; only the delete button sits above it.
- **Markup:** `role="table"` / `row` / `columnheader` / `cell` on divs, because the phone layout cannot be made from a real `<table>`.
- **Header totals** come from the same data, in mono because they are counts: "6 playlists  1,254 tracks  347 on disk (27.3 GB)", each number bold in paper and its word muted, the pieces set apart by a 16px gap. One line from 640px; on a phone, two whole lines (what is listed, then what is on disk), never a break inside "27.3 GB".
- **One size for every count** (`text-base/5`), zero or not, so a row's numbers share a line. The on-disk size hangs under its count without moving it.
- **Between 768px and 1024px** a title may take two lines; it never truncates to a few letters to keep the row short.
- **While loading**, the column tabs already stand: they are known before the data is.
- **With no playlists**, the paste field is the page's primary action, so the header's Add playlist button steps down to `secondary`.
- **Covers** (`components/artwork.tsx`): a record, 40px here and 32px in track rows. No artwork = a blank white label (`disc-blank`), the same size. The one exception is the "From my SoundCloud" picker, where a playlist is chosen by its **sleeve**: a large square cover, and a plain sleeve holding a blank record when there is no artwork.
- After a delete, the notice line above the table says what was removed and takes the focus, because the row's button is gone. On a phone the notice has its own line above the Sort menu.
- A column tab dims on hover (`opacity-85`); it never brightens past the palette.

## The "Needs you" pattern

This is the most important UI in the product. It must be impossible to miss and quick to act on.

What ships today, while browser automation is paused (see `CLAUDE.md`): the "Paused" list on the playlist page (`components/paused-tracks.tsx`) with the badge, the instruction, the step and the screenshot, and no actions. The card actions, the nav counter and the document-title count below are the pattern to build to when the browser mode returns.

- **Where:** pinned section at the top of the run page, above the track table; the nav counter; the track's own row shows the accent badge.
- **Card contents, in order:**
  1. The **Needs you** badge, then track artist — title.
  2. The **description of what is needed**, as an instruction: "Solve the captcha in the browser window, then click Continue."
  3. The screenshot (click to enlarge), so the user can find the right tab.
  4. Step indicator, mono: "step follow-artist".
  5. Actions: **Continue** (the primary button), **Give up** (danger-ghost, confirm dialog that requires a reason or uses a default), and "Bring window to front" if supported.
- **Behaviour:** Continue shows a pending state until the worker acknowledges; if the worker reports the blocker is still there, the card stays with an updated screenshot and a plain message ("Captcha still showing"). Never an error toast for this.
- **Session lost** (worker restarted): the card says so and Continue becomes "Reopen and retry step".
- The accent lives in the badge (swatch and word), the nav counter, and the needs-you segment of the run bar's progress strip. A slow pulse on the badge swatch only. No coloured stripe on the card's edge, no accent fill behind the card.
- New `needs_human` arriving updates the document title: `(2) Needs you — Gatecrusher`.

## States: every data view needs all four

- **Empty:** one sentence saying what goes here and the single action to fill it, in a dashed `border-strong` box. Where the action is one field, put the field there (the empty Playlists page has the paste field itself). No illustrations.
- **Loading:** skeleton blocks with the final layout's header and row heights, so nothing jumps when data arrives. No centred spinners for page content. Give the skeleton `role="status"` and a label.
- **Error:** what failed, in plain words, plus a retry action. Technical detail in a collapsed section, mono.
- **Populated.**

Also handle: a service that is down (the system status banner, with the command that starts it), and a notice after an action (one line, `aria-live="polite"`, above the data it is about, present in every state so it survives the reload).

## Tables (tracks and others)

- `components/ui/table.tsx`. Heads are `type-label text-label` muted; sortable heads are buttons with `aria-sort`; row hover `surface-2`.
- Tracks table columns: `#`, cover (32px record), title/artist (two-line cell), class, status, gate platform, time, HQ Download, link, select.
- **Responsive:** hide low-priority columns progressively and fold their content into the title cell's second line, rather than scrolling sideways.
- Long titles truncate with a `title` attribute; URLs are middle-truncated and mono.
- A reason (why a track failed, is manual or was cancelled) is always written out under the title, never only in a tooltip.

## Copy

**No dot separators.** The owner does not like a middle dot (or a bullet, or a pipe) between pieces of information (2026-12-06). Pieces on one line are set apart by space (an 8–16px gap, with a real space character between them so a screen reader and a test still read separate words), a number and its word carrying the rhythm; in a sentence, by a comma ("Downloaded 2 of 5 tracks, 1 in progress"); a qualifier goes in brackets ("Download zip (3 files, 24.1 MB)").

Short, literal, lower-key. "Downloaded 41 of 58", not "Success!". Button labels are verbs ("Read playlist", "Keep it", "Delete playlist"). Errors say what happened and what to do. Counts use `formatCount` and `countOf` from `lib/format.ts` ("1 file", "1,254 tracks"). No em dashes in UI copy except three fixed forms: "artist — title", the document title ("Playlists — Gatecrusher"), and a lone, `aria-hidden` dash in an empty table cell.

## Accessibility

Keyboard reachable everything; a visible focus ring (2px `--info` outline, 2px offset; on a coloured tab, an ink ring drawn inside it); `aria-live="polite"` on the Needs-you region, run progress and notices; real `<button>` and `<a>`; nav and control labels visible, not icon-only, unless the icon has an `aria-label` and a `title`; alt text on screenshots describing the blocker. A dialog opens with focus in its first field; when the thing that opened it is gone afterwards, focus is sent somewhere deliberate.

## Component checklist

Before finishing UI work, confirm:

- [ ] Uses tokens only; no raw colours, no arbitrary colour values, no default shadcn theme leftovers
- [ ] Accent appears only for Needs you; the primary action is the paper button, one per view
- [ ] Names use `type-stamp` / `type-label`; everything counted or copied is mono with `tabular-nums`
- [ ] Nothing is a pill; `rounded-full` only on records; swatches are squares
- [ ] No `text-text-faint` on text; zeros and placeholders are `text-text-muted`
- [ ] Empty, loading, error, populated states all implemented; the skeleton matches the real row heights
- [ ] Statuses go through `StatusBadge`; none are colour-only; a colour means the same thing as on the Playlists table
- [ ] Works at 375px, 768px, 1280px; no horizontal page scroll; no number hidden at any width
- [ ] No middle dot, bullet or pipe between pieces of information
- [ ] Keyboard and focus states work; `aria-live` where content updates live; `aria-sort` on sortable heads
- [ ] New text sizes or radii are registered with tailwind-merge in `lib/utils.ts`
- [ ] Paused jobs surface in: nav counter, run page pinned section, table row
- [ ] Destructive actions confirm first, and the safe choice is not the quieter button
- [ ] No layout shift when live data arrives or a sort changes
- [ ] Reduced motion respected
- [ ] Playwright e2e covers the main path and at least one non-happy state
