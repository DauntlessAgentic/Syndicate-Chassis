# Local Spine Runbook

## Start Services

```bash
pnpm services:up
```

This starts Postgres, NATS, and Letta. Ollama/Qwen is optional:

```bash
docker compose --profile qwen up -d ollama
```

## Start Apps

Use separate terminals:

```bash
pnpm dev:api
pnpm dev:console
pnpm dev:workers
```

Console: `http://127.0.0.1:3000`

API: `http://127.0.0.1:4000`

## Smoke Checks

```bash
pnpm typecheck
pnpm test
pnpm smoke:mission
pnpm build
scripts/agent/validate.sh
```

`pnpm smoke:mission` writes to `artifacts/tmp/latest-architecture-pod-smoke.md`, which is intentionally not committed.
