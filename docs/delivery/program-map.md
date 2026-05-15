# Program Map

Project: Syndicate Chassis

## Current Phase

Initialization.

The repo is ready for future implementation work, but it does not yet contain the app, services, cards, or runtime packages from the target architecture.

## Useful Work Tracks

- Repo clarity: keep the architecture, current state, and command docs accurate.
- P0 local spine: add the TypeScript workspace, Docker Compose, and health checks.
- Local console: start the Next.js app only after the workspace shape is chosen.
- Event spine: add NATS client, subject names, and event envelope.
- Security boundary: keep secrets, tool permissions, local data, and external writes explicit.
- Design direction: keep the future console practical, dense, and easy to scan.

## Near-Term Queue

1. Scaffold the TypeScript workspace.
2. Add Postgres, NATS, and Letta local services.
3. Add the Next.js console shell.
4. Add real repo-level validation.
5. Add the Codex Broker once the local spine is runnable.
6. Add OpenClaw Researcher and Critic workspaces after the event spine exists.

## Deferred

- Accessibility automation, until stable UI routes exist.
- Visual QA, until UI exists.
- CI, until the local validation command is meaningful.
- Linear and Symphony, until the repo has stable commands and a real work queue.
