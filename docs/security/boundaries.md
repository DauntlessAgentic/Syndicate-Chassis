# Security Boundaries

## Data Boundaries

- Public data: repo docs and non-secret architecture notes.
- Private local data: future mission logs, artifacts, memory, service data, and operator context.
- Agent memory: Letta memory, Mem-Palace proposals, scoped agent notes, and run history.
- External service data: future GitHub, Notion, browser, Gmail, calendar, or other connector data if added later.
- Local runtime data: Postgres, NATS, Letta, OpenClaw workspaces, Codex traces, Qwen/Ollama data, logs.

## Auth Boundaries

No app routes exist yet.

The target architecture will need explicit boundaries for:

- console access;
- API access;
- agent task submission;
- tool execution;
- memory promotion;
- external writes;
- Codex/OpenClaw auth files;
- local service dashboards.

## Tool Boundaries

Future tools should be grouped by risk:

- low: read files, search docs, summarize local artifacts;
- medium: web fetches, draft creation, local analysis;
- high: write files, modify repos, update external systems;
- critical: delete data, spend money, send external messages, expose secrets, run unrestricted shell.

Critical actions should require explicit approval.

## Change Rule

Do not loosen auth, permission, or data boundaries without documenting the reason and validation.
