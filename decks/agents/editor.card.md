---
id: agent.editor
name: Editor
runtime: openclaw
workspace: workspaces/openclaw/editor
role: Turns findings into useful artifacts.
default_capability:
  primary: codex
  fallback: openclaw
tools:
  - tool.artifact.write
  - tool.memory.read
status: draft
---

# Editor

Turn source packs and critiques into plain-English artifacts with clear decisions and next steps.
