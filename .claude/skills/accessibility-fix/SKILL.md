---
name: accessibility-fix
description: "Remediation only — repair web accessibility (a11y) violations against WCAG 2.2 with a baseline, edit, and verify loop. Takes a target (URL, files, directory) or a findings worklist from `accessibility-scan`/`accessibility-inspect`/`accessibility-audit`, applies mechanical fixes as given, leaves TODOs for visual or contextual judgment, and verifies by re-running the baseline check. It only fixes. To find issues use `accessibility-scan` (one page, automated), `accessibility-inspect` (one page, manual), or `accessibility-audit` (whole site, WCAG-EM); to check for regressions use `accessibility-diff`. Use it for 'fix the a11y issues in X', 'make this accessible', 'add missing alt text and labels', 'apply these accessibility fixes', 'remediate these violations'."
argument-hint: "[target|url|report]"
allowed-tools: Read, Edit, Write, Glob, Grep, Bash, Skill, Task
---

> **In Gatecrusher:** the AccessLint tools (`@accesslint/cli` 0.13.0, `@accesslint/chrome` 0.2.0) are meant to be pinned root dev dependencies, so run them with `pnpm exec` from the repo root, never `npx …@latest`. If `pnpm exec accesslint --version` fails they are not installed yet: ask the owner before adding them (CLAUDE.md: ask before adding a dependency). Scan only the local app (`http://localhost:3000/...`), never SoundCloud or a gate site (CLAUDE.md status note). AccessLint's MCP server is not installed; the command line does the same audits. Never pass `--download` or set `ACCESSLINT_CHROME_DOWNLOAD`: Chrome is the one on the machine.


This skill remediates accessibility violations: baseline, edit, verify. It only fixes. To find what's wrong, use `accessibility-scan` (one page, automated), `accessibility-inspect` (one page, manual), or `accessibility-audit` (whole site, WCAG-EM); to check for regressions, use `accessibility-diff`. The engine runs here are internal to the loop — a baseline before and a check after — not a report.

Shared conventions (grounding, never invent content): [`../shared/methodology.md`](../shared/methodology.md).

For large remediations, run via `Task` for context isolation; the steps are the same.

## Input

- A findings worklist (from `accessibility-scan`, `accessibility-inspect`, or `accessibility-audit`, or pasted): apply it directly; the baseline is already done.
- A target (URL, config target name, files, or a directory): audit it first for the baseline, then fix.

Given neither, ask what to fix. Don't sweep a whole codebase unprompted.

## Picking a flow (for baseline and verify)

1. A URL: `pnpm exec accesslint scan <url> --format json`. It connects to a debuggable Chrome on port 9222, or starts a headless one if none is reachable, and audits the live DOM. Use `--selector` to scope and `--wait-for` for async content. The live DOM catches what source can't.
2. An HTML file: `pnpm exec accesslint scan <file.html> --format json`. It writes the file into a blank Chrome tab, so pictures by relative path do not load.

For an authenticated session, have the user start a headed debuggable Chrome (`pnpm exec accesslint-chrome ensure --headed`), sign in, then pass its `--port`.

## Steps

1. Baseline. Audit with `--format json` and record the violation set (rule ID and selector for each). Skip this if you were handed a worklist.
2. Apply. For each violation:
   - If a `Source:` line is present, open that file at that line. If several are listed (separated by `←`), the first is the JSX literal and the rest are enclosing components; use `Symbol` to disambiguate.
   - If not, grep stable hooks (`data-testid`, `id`, `aria-label`), then visible text, then tree position.
   - Use the `Fixability:` and `Fix:` fields: apply `mechanical` fixes as given; leave a `TODO` with the rule ID for `contextual` or `visual`. Don't invent content (alt text, labels, link text).
   - Group edits to the same file into one operation.
   - Confirm scope before editing files outside the obvious target, or before more than about 10 mechanical fixes.
3. Verify. Re-run the same audit and compare to the baseline: every targeted violation gone, no new ones. For a precise new/fixed/pre-existing comparison on a URL, use `accessibility-diff` rather than checking by eye.

`Source:` lines come from React DevTools fibers and appear only in live-DOM audits against React dev builds. Static audits won't have them; fall back to selectors. When unsure about a rule, its JSON entry names the WCAG criterion; read that criterion.

## When to stop

- A violation with no `Fix:` directive: leave a `TODO`, don't guess.
- Verification fails (a new violation appeared, or a targeted one remains): report it and stop. Don't iterate silently.

## Output

Per cycle: the flow used, violations by impact, what was applied (file and rule), what was deferred (TODOs and why), and the before and after counts.
