# AGENTS.md: rules for your coding agent

Your agent reads this file first. Keep it short and current.

## Project

- **What this builds:** Plata, a web app for the person who paid for a group dinner. It reads a receipt photo, works out each person's exact share in code, and prepares request texts the payer sends themselves.
- **Who it's for:** see `INTENT.md`
- **Stack:** Python 3.12 standard-library server (`server.py`), one HTML page (`app/index.html`), the OpenRouter API (default model `openai/gpt-4.1-mini`).
- **Product Page:** `docs/index.md`, plain Markdown that GitHub Pages turns into the team's public page. Fill it only with facts from `INTENT.md` and `TEST_LOG.md`, and leave a [bracket] where the team has no answer yet.

## Commands

- **Install:** Nothing to install. Needs Python 3.12+ and, for the check, Node 18+. Copy `.env.example` to `.env` and set `OPENROUTER_API_KEY`.
- **Run:** `python3 server.py` (add `--lan` to test on a phone on the same Wi-Fi)
- **Check:** `node tests/check_split.mjs`, `python3 tests/check_assistant.py` and `python3 tests/check_server.py`

## Rules

1. **Plan first.** Before changing more than one file, propose a short plan and wait for a yes.
2. **Small changes.** One change at a time, small enough to explain in a sentence.
3. **Explain it.** Say what changed, why, what could break, and how you checked it.
4. **Check your work.** Run the checks and record the results in `TEST_LOG.md`. Never invent a result.
5. **No secrets in code.** Read keys from `.env`. Add new variable names to `.env.example`, never their values.
6. **Ask before acting on the world.** Don't send messages, spend money or publish anything without a person's OK.
7. **Stop when stuck.** If a fix fails twice, stop, say what failed, and ask before trying a third way.
