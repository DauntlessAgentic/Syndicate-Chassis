# First Mission Runbook

## Mission

Run the Research / Architecture Pod against the Syndicate Chassis target architecture.

## Current Automated Slice

```bash
pnpm smoke:mission
```

This proves:

- mission step composition;
- capability routing;
- memory promotion decisioning;
- artifact writing;
- NATS publishing when NATS is available;
- in-memory fallback when NATS is not running.

## Not Live Yet

- Real OpenClaw agent execution.
- Real Codex task execution.
- Real Letta memory writes.
- Real Postgres persistence.

Those are adapter boundaries now, not finished runtime behavior.
