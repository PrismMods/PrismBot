---
name: run-quartzbot
description: Work on QuartzBot, the Node Discord bot for Quartz — PrismBot release announcer (announcer/releases.js, GitHub release webhook) and PrismAI chat (ai/, OpenRouter, answering from knowledge.md) — its tests, local webhook testing with scripts/fake-release.js, and replaying a release with scripts/announce.js. Use before changing or running anything in QuartzBot or updating its knowledge.md.
---

# QuartzBot

One process, two Discord applications (`index.js`): **PrismBot** owns release announcements and
every message already posted (its token must stay the original application's); **PrismAI** is a
separate application for chat.

| Path | What |
|---|---|
| `announcer/releases.js` (+ `releases.test.js`) | GitHub "release published" webhook → announcement + language button |
| `ai/chat.js`, `config.js`, `openrouter.js`, `store.js` | PrismAI chat via OpenRouter |
| `knowledge.md` | hand-written: "Always" (rules, sent every time), per-OS install steps, mods without docs, Korean/alias glossary |
| `knowledge/<mod>/` | generated copy of the published Quartz, Topaz and Sapphire docs; never edit, run `npm run sync-docs` |
| `ai/knowledge.js` (+ `knowledge.test.js`) | BM25 search: each question gets "Always" plus the few sections that match it |
| `scripts/fake-release.js` | posts a signed fake release event to the LOCAL bot (test the announcement without a release) |
| `scripts/announce.js` | replays an already-published release through the announcer webhook |

```bash
QB=/Users/preluminance/Coding/PrismMods/.claude/skills/quiet-build/quiet.sh
$QB npm test        # node --test, offline
npm run sync-docs   # after a docs site is pushed (reads GitHub main, not the local checkouts)
```

PrismAI missed a question: add it to `QUESTIONS` in `ai/knowledge.test.js`, then fix it with a clearer section heading or
a glossary entry. Install pages are not synced, because `knowledge.md` has its own steps: check those by hand when an
installer, loader or download link changes. The Celestine mod loader's repo is private, so keep it out until it is public.

`npm start` connects to Discord with real tokens, and `scripts/announce.js` posts publicly: run
either only when the user asks. Commits: `agents/commits.md`.

## Missed announcements

Production runs on Render's free tier (`https://quartzbot-dkr7.onrender.com/webhook`), which sleeps
when idle. A cold start outlasts GitHub's 10 s webhook timeout, so every event of a release made
while it slept fails ("context deadline exceeded"; Sapphire 1.0.0-a11, 2026-12-07). Before any
`gh release create` in a Prism repo, wake it and wait for a fast 200:
`curl -sS -o /dev/null -w '%{http_code} %{time_total}s\n' --max-time 90 https://quartzbot-dkr7.onrender.com/`.
Missed already: Redeliver the `published` delivery (repo Settings → Webhooks → Recent Deliveries;
`gh api …/hooks/<id>/deliveries/<id>/attempts` needs the `admin:repo_hook` scope), or
`scripts/announce.js <owner/repo> <tag> --url=…/webhook` with the production secret in `.env`.
