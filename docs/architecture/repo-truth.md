# Repo Truth

Project: Syndicate Chassis

## What This Repo Is

This repo is the new home for Syndicate Chassis: a local-first agent habitat where persistent agents coordinate, use tools, remember useful lessons, produce artifacts, and improve from run evidence.

The current repo has a P0 app scaffold. It includes:

- the v0.5 target architecture;
- a small Agentic Chassis harness;
- TypeScript workspace packages;
- a Next.js console scaffold;
- a Fastify API scaffold;
- a worker smoke mission;
- Docker Compose for local Postgres, NATS, Letta, and optional Ollama/Qwen;
- starter cards, Mem-Palace pages, validation, design, and security docs.

## Current Shape

- Root path: `/home/craig/agentic-stack/syndicate-chassis`
- Git remote: `https://github.com/DauntlessAgentic/Syndicate-Chassis.git`
- Branch: `main`
- App code: `apps/console`, `apps/api`, `apps/workers`
- Package manager: `pnpm`
- Harness profile: `custom`
- Likely UI mode: `app`

## Target Architecture

Read `docs/architecture/target-architecture-v0.5.md` before implementation.

The target architecture points toward:

- TypeScript / Node / Next.js;
- a local Next.js console;
- OpenClaw-backed resident agents;
- NATS + JetStream from day one;
- Mastra for mission workflows;
- Codex OAuth through a central broker;
- local Qwen for cheap background tasks;
- Letta for durable agent memory;
- Postgres/pgvector for state and retrieval;
- Markdown/MDX Mem-Palace for promoted collective memory;
- a custom TypeScript improvement loop.

## Important Surfaces

- Architecture source: `docs/architecture/target-architecture-v0.5.md`
- Repo truth: `docs/architecture/repo-truth.md`
- Current handoff: `docs/architecture/current-state-handoff.md`
- Program map: `docs/delivery/program-map.md`
- Validation: `scripts/agent/validate.sh`
- Design seed: `DESIGN.md`
- Security docs: `docs/security/`
- Local services: `docker-compose.yml`
- Cards: `decks/`
- Mem-Palace: `mem-palace/`
- OpenClaw workspace seeds: `workspaces/openclaw/`

## Harness Decisions

Added now:

- `repo-truth`, because future agents need a plain map of the repo.
- `validation`, because even a pre-app repo needs a basic proof command.
- `design-seed`, because the target architecture includes a local console.
- `security`, because the target architecture includes local auth, tools, secrets, agent permissions, memory, and service data.

Deferred:

- Accessibility checks, until stable UI routes exist.
- Visual QA, until a UI exists.
- CI, until validation includes real app commands.
- Linear and Symphony, until there is a stable command set and real work queue.

## Do Not Touch Without Approval

- Local auth files, especially Codex/OpenClaw auth state.
- `.env` files and secret-bearing local config.
- Real local service data under future `data/` paths.
- External writes, messaging, email, or Notion/GitHub mutations.
- Silent self-improvement of core behavior.
