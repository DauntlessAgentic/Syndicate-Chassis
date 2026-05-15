---
id: mem.decisions.adr-0001-local-first-spine
type: adr
scope: collective
status: active
---

# ADR-0001: Start With A Local-First Spine

## Decision

Build the P0 spine locally before cloud deployment.

## Why

The target architecture is meant to run on Craig's Dell tower first and should avoid API spend or deployment complexity until the local mission loop works.

## Consequences

- Docker Compose owns the first Postgres, NATS, and Letta setup.
- The console runs locally.
- Vercel remains a future-compatible target, not a current requirement.
