---
name: web-design-guidelines
description: Review UI code for Web Interface Guidelines compliance. Use when asked to "review my UI", "check accessibility", "audit design", "review UX", or "check my site against best practices".
metadata:
  author: vercel
  version: "1.0.0"
  argument-hint: <file-or-pattern>
---

# Web Interface Guidelines

Review files for compliance with Web Interface Guidelines.

## How It Works

1. Read the guidelines in [rules.md](rules.md), beside this file
2. Read the specified files (or prompt user for files/pattern)
3. Check against all rules in the guidelines
4. Output findings in the terse `file:line` format

## Guidelines Source

The rules are kept in this folder so the skill works with no network. Do not fetch them. `rules.md` is `command.md` from vercel-labs/web-interface-guidelines at commit 4ecfb9f, saved on 2026-11-20. To update it, fetch that file again, compare, and change the commit here and in `.claude/skills/SOURCES.md`.

Some rules name React or Tailwind (`onKeyDown`, `focus-visible:ring-*`, `<Link>`). On plain HTML and CSS, read them for their intent: a visible `:focus-visible` style, a real `<a>` or `<button>`.

## Usage

When a user provides a file or pattern argument:
1. Read `rules.md`
2. Read the specified files
3. Apply all rules from the guidelines
4. Output findings using the format specified in the guidelines

If no files specified, ask the user which files to review.
