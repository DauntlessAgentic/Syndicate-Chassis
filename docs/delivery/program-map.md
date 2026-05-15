# Program Map

Project: Syndicate Chassis

## Current Phase

P0 local spine.

The repo has a working TypeScript scaffold for the first local runtime shape. The current work is to move from scaffolded adapters to a live local demo.

## Useful Work Tracks

- Repo clarity: keep the architecture, current state, and command docs accurate.
- P0 local spine: keep the TypeScript workspace, Docker Compose, and health checks coherent.
- Local console: evolve the Next.js console from scaffold to live mission surface.
- Event spine: add NATS client, subject names, and event envelope.
- Security boundary: keep secrets, tool permissions, local data, and external writes explicit.
- Design direction: keep the future console practical, dense, and easy to scan.

## Near-Term Queue

1. Start local services and verify ports.
2. Bind the API snapshot to live service checks.
3. Add persistent Postgres writes for missions/events/artifacts.
4. Add NATS stream initialization.
5. Add a controlled Codex Broker demo.
6. Add OpenClaw Researcher and Critic bridge execution.

## Deferred

- Accessibility automation, until stable UI routes exist.
- Visual QA, until UI exists.
- CI, until the local validation command is meaningful.
- Linear and Symphony, until the repo has stable commands and a real work queue.
