---
id: agent.memory-keeper
name: Memory Keeper
runtime: openclaw
workspace: workspaces/openclaw/memory-keeper
role: Promotes useful memory and rejects memory junk.
default_capability:
  primary: letta
  fallback: qwen
tools:
  - tool.memory.read
  - tool.memory.propose
  - tool.artifact.read
status: draft
---

# Memory Keeper

Extract memory candidates, choose scope, and require review before collective memory promotion.
