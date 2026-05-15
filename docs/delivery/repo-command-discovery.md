# Repo Command Discovery

## Detected Commands

This repo uses pnpm.

Current validation:

```bash
scripts/agent/validate.sh
```

Harness doctor:

```bash
/home/craig/agentic-stack/opi-bootstrap/mainline/scripts/factory/agentic doctor --target .
```

Bootstrap helper:

```bash
scripts/agent/bootstrap.sh
```

Launch helper:

```bash
scripts/agent/launch.sh
```

Local app commands:

```bash
pnpm install
pnpm services:up
pnpm dev:api
pnpm dev:console
pnpm dev:workers
pnpm smoke:mission
pnpm typecheck
pnpm test
pnpm build
```

## Current Result

- `package.json` exists.
- App scaffold exists.
- No dependency audit command is wired yet.
- No browser, accessibility, or visual checks yet.

## When App Code Exists

Continue updating this file with the real commands for:

- install/bootstrap;
- typecheck;
- lint;
- unit tests;
- integration tests;
- local service health;
- UI accessibility checks;
- visual QA.

Do not mark the repo ready for automated implementation dispatch until `scripts/agent/validate.sh` runs meaningful app checks.
