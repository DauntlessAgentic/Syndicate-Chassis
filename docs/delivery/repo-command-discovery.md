# Repo Command Discovery

## Detected Commands

This repo has no package manager or app commands yet.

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

`launch.sh` is expected to fail until an app scaffold and `dev` script exist.

## Current Result

- No `package.json` yet.
- No app scaffold yet.
- No dependency audit command yet.
- No browser, accessibility, or visual checks yet.

## When App Code Exists

Update this file with the real commands for:

- install/bootstrap;
- typecheck;
- lint;
- unit tests;
- integration tests;
- local service health;
- UI accessibility checks;
- visual QA.

Do not mark the repo ready for automated implementation dispatch until `scripts/agent/validate.sh` runs meaningful app checks.
