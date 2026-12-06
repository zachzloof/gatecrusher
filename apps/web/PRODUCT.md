<!-- impeccable:product-schema 1 -->

# Gatecrusher: product record

Written for the impeccable design plugin on 2026-12-05. Facts come from the repo's `CLAUDE.md` and from the owner's answers that day. The project skill `.claude/skills/frontend-design/SKILL.md` is the source of truth for the design system; if this file and that skill disagree, the skill wins.

## Platform

web

## Users

One person: the owner, who collects tracks from SoundCloud playlists and wants the best file of each. (That the owner is a DJ is inferred from the project's own design notes, not stated by them.) Since 2026-10-07 the same app is also handed to a few friends as a desktop installer to test, behind an access code with an end date.

Confirmed by the owner (2026-12-05): it is used **in the evening, in a dim room**.

## Product Purpose

Take a SoundCloud playlist link and say, for every track, how its high-quality file can be had: a native SoundCloud download, a third-party free-download gate (Hypeddit, ToneDen and the like), a store (Bandcamp, Beatport), or not at all. Download the native ones into a local folder, and show where to gate or buy the rest.

Success (inferred from the owner's brief, not stated as a goal) is a playlist the owner can read at a glance (how many tracks, how many of each kind, how many already on disk) and act on without opening each track.

## Positioning

Inferred from what the product does; the owner has not written a positioning statement. It reads a whole playlist and sorts every track by how it can be obtained, which SoundCloud itself does not show. It is a personal tool built to professional standards, not a service: one user, a machine they control, files on their own disk.

## Operating Context

- Runs locally: a Next.js web app, a worker and Postgres on the owner's machine; or the desktop installer with all three inside.
- Downloads run through yt-dlp with a SoundCloud login token the owner pastes on the Connect SoundCloud page. A burner account is recommended.
- Browser automation of gates is paused (2026-10-05). Gates and stores are listed as links for the owner to open by hand: the **HQ Download** column.
- Screens today: Playlists (the list), a playlist's page (run bar, paused tracks, tracks table), Settings, Connect SoundCloud.

## Capabilities and Constraints

- Every track has one classification: **native**, **gate**, **buy** or **none**. Those four words are the product's vocabulary and appear the same everywhere.
- A playlist summary carries: track count, a count per classification, and the number and total size of files on disk.
- A job is Queued, Running, Needs you, Downloaded, Manual, Failed or Cancelled.
- Never automates a captcha or anti-bot check; a step that needs a person pauses the job and says what is needed ("Needs you").
- Never buys anything. Store links are only ever shown.
- The SoundCloud token is never shown, logged or returned by an API.
- No requests to SoundCloud or gate sites while developing; tests use fixtures.
- Dependencies are fixed by the stack in `CLAUDE.md`; a new one, web fonts included, needs the owner's yes. Archivo and Courier Prime (Google fonts through `next/font`) were approved on 2026-12-05.

## Brand Commitments

- The name is **Gatecrusher**.
- The owner's brief for the look (2026-12-05): the Playlists page "looks a bit bland, and things are out of line"; the app should "look less AIey and more cool/original" and "feel more unique"; every playlist entry should show its numbers.
- The owner chose the **White Label** direction out of three: warm vinyl black, label-paper type, label-stock colours that each name something, covers cut as records. It is described in full in the `frontend-design` skill.
- The owner first chose six numbers per playlist, then cut them to three on 2026-12-06: Tracks (orange), On disk (green), DRM (red), at every width.
- The logo is the three gate bars with an orange line through them. The owner went back to it from a record mark on 2026-12-06 ("the orange line going through the gates was cooler"), and it replaced the "Gatecrusher" wordmark at the top of the nav. DRM is a true red, not the palette's pink.
- The owner does not like dots between pieces of information; nothing is separated by a middle dot.

## Evidence on Hand

- Real data only: the owner's own playlists in the local database. Screens are reviewed with the e2e fixtures (`apps/web/e2e/fixtures.ts`), never with invented marketing content.
- There are no testimonials, press, logos or photographs, and none should be made up. The only images are SoundCloud artwork, which may be missing.

## Product Principles

1. **Say how, for every track.** The classification is the product; it is visible wherever a track or a playlist is.
2. **Numbers line up.** A list of playlists is a table to be compared down its columns.
3. **Hand over, never fake.** When a person is needed, say exactly what for, and wait.
4. **Nothing happens that was not asked for.** No purchase, no silent retry against a block, no hidden upload.
5. **Plain words.** Short, literal copy; an error says what happened and what to do.

## Accessibility & Inclusion

No formal standard was set by the owner. The working floor (inferred from the project's own checklist, not stated by the owner): text contrast of at least 4.5:1, status never by colour alone, everything reachable by keyboard with a visible focus ring, reduced motion respected, no horizontal page scroll at 375px.
