# PrismBot

This repository runs two Discord apps in one process: PrismBot announces GitHub releases of the PrismMods projects, and PrismAI answers
questions about them. Run the tests with `npm test`.

PrismAI answers from `knowledge.md` (its rules, install steps and the Korean glossary) and from `knowledge/`, a copy of
each mod's published docs. Each question gets only the sections that match it (`ai/knowledge.js`). After a docs update,
run `npm run sync-docs` and commit the result.

## Notes

- **Unofficial.** PrismBot is not made by or affiliated with 7th Beat Games.
- **Major AI use.** AI tools wrote much of this project's code and graphics. People direct, review and test the work.
- **PrismAI's answers are AI-generated.** They can be wrong, so verify any important information.
