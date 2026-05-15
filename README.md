# Syndicate Chassis

Syndicate Chassis is a local-first agent habitat for persistent AI agents.

The current repo is intentionally small. It starts with the v0.5 target architecture plus a lean Agentic Chassis harness so future Codex or Claude threads can understand the project, validate basic repo health, and begin implementation without guessing.

## Current State

- Local path: `/home/craig/agentic-stack/syndicate-chassis`
- GitHub remote: `https://github.com/DauntlessAgentic/Syndicate-Chassis.git`
- App scaffold: P0 scaffold in place
- Harness profile: `custom`
- Likely UI mode: `app`
- Current source of truth: `docs/architecture/target-architecture-v0.5.md`

## Architecture Bet

The v0.5 target is a local TypeScript/Node system where OpenClaw-backed resident agents coordinate through NATS, use Codex OAuth and local Qwen for low-cost reasoning, keep durable memory in Letta and a Markdown Mem-Palace, produce real artifacts, and improve cards/skills from run evidence.

The first product surface is a local Next.js console scaffold backed by a small Fastify API, worker smoke run, shared TypeScript packages, Docker service definitions, starter cards, and Mem-Palace seeds.

## Start Here

1. Read `AGENTS.md`.
2. Read `docs/architecture/repo-truth.md`.
3. Read `docs/architecture/target-architecture-v0.5.md`.
4. Read `docs/delivery/program-map.md`.
5. Run `scripts/agent/validate.sh`.

## Harness Added

- Repo-truth docs for future agents.
- Validation scripts for basic repo health.
- Design seed for the planned local console.
- Security boundary docs because the target architecture includes auth, tools, local services, secrets, memory, and agent permissions.

Deferred for now:

- Accessibility checks, until stable UI routes exist.
- Visual QA, until a UI exists.
- CI, until validation proves real app commands.
- Linear and Symphony, until this repo has stable commands and a real work queue.

## Validation

Run:

```bash
scripts/agent/validate.sh
```

This checks the harness files, Docker Compose config, TypeScript typecheck, unit tests, smoke mission, and production build.

## Local Run

```bash
pnpm install
pnpm services:up
pnpm dev:api
pnpm dev:console
```

Console: `http://127.0.0.1:3000`

API: `http://127.0.0.1:4000`
