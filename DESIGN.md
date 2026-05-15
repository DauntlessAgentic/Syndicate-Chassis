# Design Direction

Status: design seed
Generated: 2026-05-15T15:32:16+00:00
Project: Syndicate Chassis
UI mode: app

## North Star

This project should feel calm operator console, practical, dense when needed, clear under pressure.

The first design goal is not perfection. The first design goal is a clear, likeable starting direction that can evolve without rewriting the product.

## Audience

Craig and future Codex/Claude agents building the local prototype

## Product Shape

local-first agent habitat and mission console

## Visual Direction

- Color: neutral base with restrained signal colors
- Typography: clear system UI typography
- Layout: start with calm hierarchy, obvious actions, and enough visual character that the product does not feel generic.
- Motion: use motion only when it helps orientation, progress, or feedback.

## Accessibility Target

WCAG AA once UI routes exist

## References

- Target architecture v0.5: local-first TypeScript/Node/Next.js, OpenClaw resident agents, NATS, Mastra, Codex OAuth, Qwen, Letta, Postgres/pgvector, Markdown Mem-Palace

## Anti-Goals

- Do not add enterprise ceremony or automation before the repo has real commands and working surfaces

## Validation

- UI changes should include desktop and mobile visual proof once UI exists.
- Public or stable routes should pass an accessibility check once UI exists.
- Repeated design feedback should become tokens, component rules, or docs.

## Current UI Status

No UI exists yet. The target architecture expects a local Next.js console, so this design direction is a seed for that future surface, not proof of an implemented interface.
