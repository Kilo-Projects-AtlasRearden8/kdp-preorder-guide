# STATUS

## What was built

A beginner manual and printable checklist for indie authors running their first
Amazon KDP preorder, published by Asdale Dynamics, LLC. No ads account
required.

Files:
- `idea.md` — quality-gate step 0 record; VERDICT: BUILD
- `README.md` — project readme with a Usage section containing copy-paste commands
- `LICENSE` — MIT License, copyright line "Copyright (c) 2026 Asdale Dynamics, LLC"
- `package.json` — Node project; `npm test` runs `node --test`
- `docs/01-overview.md` — what a KDP preorder is and why it matters
- `docs/02-backward-timeline.md` — backward launch timeline from T-6 weeks to T+2 weeks
- `docs/03-printable-checklist.md` — printable checkbox checklist
- `docs/04-tactics.md` — ARC readers, newsletter emails, organic launch tactics
- `site/` — static HTML version of the manual (index, overview, timeline, checklist, tactics + style.css), all local links working
- `test/validate.mjs` — offline automated tests run with `npm test`
- `STATUS.md` — this file

## How to run it

Read the manual:
```
open site/index.html          # browser (macOS)
xdg-open site/index.html      # Linux
start site/index.html         # Windows
```
Or read the Markdown files in `docs/`, and print
`docs/03-printable-checklist.md` or `site/checklist.html` for the checklist.

Run the automated checks:
```
npm test
```
(Requires Node.js; no extra packages to install.)

## Verification results

`npm test`: 8 tests, 8 pass, 0 fail:
1. LICENSE exists with MIT license and correct copyright line — pass
2. idea.md has VERDICT: BUILD — pass
3. README.md has a Usage section with copy-paste commands — pass
4. docs contain 3+ real docs with 3000+ words total — pass (4 docs, ~4,200 words)
5. no stubs, TODOs, or placeholder markers in content files — pass
6. site contains HTML pages with working local links — pass
7. each HTML page credits Asdale Dynamics, LLC — pass
8. npm test entry point works — pass

No `.github/workflows` files were created. No push, no remote repository, no
publish. No secrets, API keys, or personal data in files.

## Known gaps

- HTML pages are condensed adaptations of the Markdown docs, not a 1:1 word-for-word mirror; the Markdown is the authoritative source.
- No automated spellcheck or link checker beyond the local link validation in `test/validate.mjs`.
- The checklist print styles are basic browser print; no dedicated print CSS beyond `@media print` rules that hide navigation.
- No live development server; the site is static HTML intended to be opened directly in a browser.
