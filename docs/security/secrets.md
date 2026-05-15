# Secrets

## Rules

- Do not commit secrets.
- Keep `.env` files out of git unless they are explicit examples.
- Prefer documented environment variable names over embedded values.
- Do not commit Codex OAuth files, OpenClaw auth state, Letta tokens, database credentials, or local service credentials.
- Do not paste secret values into docs, issues, artifacts, or run logs.

## Required Environment Variables

No production secrets yet. Local development defaults are documented in `.env.example`.

Expected future secret categories:

- Postgres credentials;
- Letta credentials or local tokens;
- Codex/OpenClaw auth paths;
- NATS credentials if the local setup stops being unauthenticated;
- external connector credentials if GitHub, Notion, Gmail, calendar, or browser automation are added.
