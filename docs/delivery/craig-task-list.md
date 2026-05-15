# Craig Task List

These items do not block local scaffolding, but they need Craig before the system should be treated as live.

## Decisions

1. Choose OpenClaw isolation mode: one gateway with multiple workspaces, or separate processes per resident agent.
2. Approve Codex Broker concurrency: start at `1`, or allow `2` simultaneous Codex runs.
3. Choose Qwen serving path: Ollama first, or a heavier local serving layer.
4. Confirm Letta should run local-only for the first demo.
5. Approve the first Mem-Palace promotion policy.

## Local Setup

1. Confirm whether ports `3000`, `4000`, `4222`, `8222`, `5432`, `8283`, and `11434` are acceptable on the Dell tower.
2. Confirm where OpenClaw workspaces should physically live if they should not stay under this repo.
3. Confirm whether Codex CLI execution can be enabled for smoke demos with `SYNDICATE_ALLOW_CODEX_EXEC=1`.

## External Boundaries

1. Do not push until Craig asks.
2. Do not connect Notion, GitHub write actions, Gmail, calendar, Slack, or Linear until Craig asks.
3. Do not promote memory to canon without Craig approval.
