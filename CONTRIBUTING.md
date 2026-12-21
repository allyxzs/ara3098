# Contributing to ARA 3098 · Myth Chronicler

Thanks for helping the Myth Chronicler keep better chronicles of parallel worlds.

## Principles

- **Local-first:** the agent is a single self-contained page (`index.html`). No server, no account, no tracking, no external requests. User data stays in the browser under `ara3098:` keys in `localStorage`.
- **Trilingual parity (i18n):** every user-facing string exists in English, Portuguese (pt-BR) and Spanish (es). If you add or change a string in one language, update all three in the same commit — EN/PT/ES parity is a release requirement, not a nice-to-have.
- **No build step:** plain HTML/CSS/JS in one file. Do not add bundlers, frameworks or dependencies.
- **Myth-specific content:** examples, prompts and docs should speak the language of this agent — origin variants, lineages, relics, mythic calendars, chroniclers and their biases — not generic placeholder text.

## Before you commit

1. Open `index.html` in a browser and check all three languages.
2. Run the test suite:

   ```sh
   node tests/run.mjs
   ```

   It must pass with no failures.
3. Keep `README.md`, `README.pt-BR.md` and `README.es.md` in sync when behavior changes.
4. Update `docs/guide.md` and `examples/scenarios.md` when you add a feature, keeping the EN/PT/ES sections parallel.

## Commits and pull requests

- Small, focused commits with imperative messages ("Add relic tracker", "Fix lineage export").
- One topic per pull request; describe what changed in each language if strings were touched.
- Never commit personal chronicles or exported user data.

## Reporting issues

Include the language in use, the browser, and the exact steps that reproduce the problem. Screenshots of the chronicle view help — redact anything private first.
