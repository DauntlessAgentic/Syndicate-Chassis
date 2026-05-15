# AGENTS.md

## Communication

- Use plain English in user-facing responses.
- Use code when code is needed; otherwise use normal direct language.
- Avoid internal process jargon unless it is genuinely needed.
- Put the human summary first and supporting detail second.

## What This Repo Is

Syndicate Chassis is a new local-first agent habitat project.

Right now this repo has the target architecture, a small Agentic Chassis harness, and the first TypeScript local-spine scaffold.

## Start Here

1. Read `README.md`.
2. Read `docs/architecture/repo-truth.md`.
3. Read `docs/architecture/target-architecture-v0.5.md`.
4. Read `docs/delivery/repo-command-discovery.md`.
5. Read `DESIGN.md` before UI work.
6. Run `scripts/agent/validate.sh` before handoff.

## Current Harness

- Profile: `custom`
- UI mode: `app`
- Added modules: `repo-truth`, `validation`, `design-seed`, `security`
- Deferred modules: `accessibility`, `visual-qa`, `ci`, `linear`, `symphony`

## Working Rules

- Treat repo docs and live files as truth.
- Do not assume an app exists until `package.json` and app directories exist.
- Use `TMPDIR=/tmp` for local `tsx` runners on this WSL machine.
- Do not push unless Craig explicitly asks.
- Do not add Linear or Symphony until validation and real work items exist.
- Do not expose or commit local auth, Codex OAuth files, OpenClaw state, Letta data, database files, or `.env` values.
- Keep validation evidence in the handoff.

## Current Validation

```bash
scripts/agent/validate.sh
```

That command runs typecheck, unit tests, a smoke mission, Docker Compose config validation, and a production build.
