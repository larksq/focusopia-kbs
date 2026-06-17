# Focusopia KBs

This repository is for personal use only for now.

It publishes Focusopia knowledge-base snapshots as markdown notes, plus Graphify graph outputs derived from those notes. The contents are expected to change over time and will be updated periodically.

This is not a supported developer tool or a recommended integration target. I am still evaluating whether this pipeline can help general developers in a reliable way. If you use anything here, use it at your own risk.

## Contents

- `kbs/` contains markdown OpenKB vault snapshots.
- `graphify/` contains Graphify graph JSON, reports, communities, and build summaries.
- `public/` contains a Firebase Hosting chat app for browsing and querying the published KB snapshot.
- `tools/build-site-data.mjs` regenerates the hosted manifest and search index from `kbs/` and `graphify/`.

## Hosted App

The hosted app answers inventory questions deterministically from `public/data/kb-index.json`. It can also ground Gemini or OpenAI-compatible responses in the published GitHub notes and Graphify metadata when a browser API key is supplied by the user.

Regenerate data:

```bash
npm run build:data
```

Deploy:

```bash
npx firebase-tools@latest deploy --only hosting
```
