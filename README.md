# KDP Preorder Launch Guide

A beginner manual and printable checklist for indie authors running their first
Amazon KDP preorder — no ads account required.

Created and published by **Asdale Dynamics, LLC** (Dylan Asdale, founder),
Indiana, formed October 2026. Asdale Dynamics makes beginner-friendly AI
education, books and guides, and practical tools that the LLC can publish or
sell. This guide follows the same plain-English, step-by-step, never
condescending style found at dylanasdale.github.io and in *The Massive AI
Manual*.

## What this is

Launching a KDP preorder is exciting, but launch week is where most first-time
indie authors lose momentum. They wing it, forget to line up ARC readers, skip
the newsletter, and publish to zero reviews and silence. Amazon's algorithm then
buries the book, and first-week sales flatline.

This guide gives you a small, backward timeline from publication day back to
preorder launch, plus a printable checklist you can tick off as you go. Nothing
here requires a paid ads account, a marketing budget, or technical skills.

## Contents

- `docs/01-overview.md` — what a KDP preorder is and why preorders matter
- `docs/02-backward-timeline.md` — the step-by-step backward launch timeline
- `docs/03-printable-checklist.md` — printable checkbox checklist
- `docs/04-tactics.md` — ARC readers, newsletters, and organic launch tactics
- `site/` — static HTML version of the same manual for reading in a browser

## Usage

### Read the manual in Markdown

Open any doc in your text editor or Markdown viewer:

```
open docs/01-overview.md
open docs/02-backward-timeline.md
open docs/03-printable-checklist.md
open docs/04-tactics.md
```

### Read the static HTML site

Open the landing page in your browser:

```
open site/index.html
```

Or, if you prefer the command line:

```
xdg-open site/index.html        # Linux
open site/index.html            # macOS
start site/index.html           # Windows
```

### Run the automated checks

This project includes offline tests that verify the docs, HTML site, links, and
license file are all in place. Node.js is required (no install of extra
packages — tests use Node's built-in test runner).

```
npm test
```

Expected output: all tests pass, e.g.

```
ok KDP preorder guide validation - all checks passed
```

### Print the checklist

Open `docs/03-printable-checklist.md` and print it, or print
`site/checklist.html` from your browser. Tick each box as you complete it.

## Project structure

```
kdp-preorder-guide/
├── idea.md                 # Idea record (quality gate step 0)
├── LICENSE                 # MIT License, Asdale Dynamics, LLC
├── README.md               # This file
├── STATUS.md               # Build record: what was built and how it was verified
├── package.json            # Node project, test script uses node --test
├── docs/                   # Markdown manual
│   ├── 01-overview.md
│   ├── 02-backward-timeline.md
│   ├── 03-printable-checklist.md
│   └── 04-tactics.md
├── site/                   # Static HTML version of the manual
│   ├── index.html
│   ├── overview.html
│   ├── timeline.html
│   ├── checklist.html
│   ├── tactics.html
│   └── style.css
└── test/                   # Offline automated tests
    └── validate.mjs
```

## Credit

Written and maintained by **Asdale Dynamics, LLC**. Dylan Asdale is a
registered nurse turned AI author and founder of Asdale Dynamics, LLC (Indiana,
formed October 2026). His book *The Massive AI Manual* and hub site
dylanasdale.github.io explain AI "like a friend would": plain English, step by
step, never condescending.

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC. See `LICENSE`.
