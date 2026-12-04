# STATUS

## What was built

A beginner manual and printable checklist for indie authors running their first
Amazon KDP preorder, published by Asdale Dynamics, LLC. No ads account
required. Written in a plain-English, step-by-step, never condescending voice
("like a friend would explain it"), matching the style of *The Massive AI
Manual* and dylanasdale.github.io.

Files:
- `idea.md` — quality-gate step 0 record; VERDICT: BUILD
- `README.md` — project readme with a Usage section containing copy-paste commands; credits Asdale Dynamics, LLC
- `LICENSE` — MIT License, copyright line "Copyright (c) 2026 Asdale Dynamics, LLC"
- `package.json` — Node project; `npm test` runs `node --test`
- `docs/01-overview.md` — what a KDP preorder is and why preorders matter (664 words)
- `docs/02-backward-timeline.md` — backward launch timeline T-6 weeks to T+2 weeks (1,176 words)
- `docs/03-printable-checklist.md` — printable checkbox checklist (511 words)
- `docs/04-tactics.md` — ARC readers, newsletter emails, organic launch tactics (1,111 words)
- `site/` — static HTML version of the manual: index, overview, timeline, checklist, tactics + style.css; every page credits Asdale Dynamics, LLC; all local links verified working
- `test/validate.mjs` — offline automated tests run with `npm test`
- `STATUS.md` — this file

## How to run it

Read the manual (Markdown):
```
open docs/01-overview.md
open docs/02-backward-timeline.md
open docs/03-printable-checklist.md
open docs/04-tactics.md
```

Read the static HTML site in a browser:
```
open site/index.html          # macOS
xdg-open site/index.html      # Linux
start site/index.html         # Windows
```

Print the checklist:
```
open docs/03-printable-checklist.md   # then print
# or
open site/checklist.html              # then print from browser
```

Run the automated checks (Node.js required; no extra packages to install):
```
npm test
```

## Verification results

`npm test`: 8 tests, 8 pass, 0 fail:
1. LICENSE exists with MIT license and correct copyright line — pass
2. idea.md has VERDICT: BUILD — pass
3. README.md has a Usage section with copy-paste commands — pass
4. docs contain 3+ real docs with 3000+ words total — pass (4 docs, 3,462 words)
5. no stubs, TODOs, or placeholder markers in content files — pass
6. site contains HTML pages with working local links — pass
7. each HTML page credits Asdale Dynamics, LLC — pass
8. npm test entry point works — pass

No `.github/workflows` files were created. No push, no remote repository, no
publish. No secrets, API keys, or personal data in files. Committed as the
existing git identity; no co-author trailers.

## Known gaps

- HTML pages are HTML adaptations of the Markdown docs, covering the same
  content; the Markdown files in `docs/` are the authoritative source.
- No automated spellcheck beyond the local link validation in
  `test/validate.mjs`.
- Checklist print styles use basic `@media print` rules that hide navigation;
  no dedicated print stylesheet beyond that.
- No live development server; the site is static HTML intended to be opened
  directly in a browser.
