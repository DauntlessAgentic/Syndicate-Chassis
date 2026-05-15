# 🧬 Syndicate Chassis — Target Architecture v0.5

**Status:** Draft architecture for local prototype  
**Primary deployment target:** Craig’s Dell tower / local-first personal runtime  
**Secondary future target:** Vercel-compatible TypeScript/Next.js deployment path  
**Notion:** deferred work surface / authoring layer; not required for v0.5 runtime  
**Vercel:** deferred deployment target; use compatible languages/primitives now  
**Core language bias:** TypeScript / Node / Next.js  
**Hard constraint:** no Microsoft products in the core stack  
**Cost constraint:** avoid API spend where possible; use Codex OAuth and/or local Qwen for model calls  
**Architecture stance:** practical agent habitat first; governance/config only where it helps the agents do real work safely and repeatedly  

---

## 0. Plain-English Definition

**Syndicate Chassis is the local operating environment where persistent AI agents live, coordinate, use tools, remember, produce artifacts, and improve from experience.**

It is not just a prompt library.  
It is not just a workflow engine.  
It is not just an enterprise control plane.  
It is not just Notion.  
It is not just OpenClaw.  
It is not just Codex.

It is the **agent habitat** that combines:

- persistent agents;
- mission intake;
- team formation;
- typed communication;
- real tool use;
- memory;
- artifacts;
- self-improvement;
- visibility;
- local execution;
- cost-aware model/capability routing.

The goal is simple:

> Give the system a mission. It assembles or activates the right agents. Agents coordinate through a message mesh. They use tools. They produce a useful artifact. The system remembers what mattered and gets better next time.

---

## 1. What changed from v0.4 to v0.5

v0.4 leaned toward a clean TypeScript-native stack: Mastra, NATS, Postgres/pgvector, MCP, Codex adapter, OpenClaw adapter, Hermes later.

v0.5 sharpens the design around Craig’s real constraints and existing assets:

1. **Codex OAuth is not only for coding.**
   Paperclip-style agents have already used Codex OAuth for non-coding work. Since API costs are not acceptable right now, Codex OAuth becomes a primary cost-control mechanism.

2. **Codex becomes a general resident reasoning/execution backend, not only a coding worker.**
   It is still especially good for coding and repo work, but Society/Syndicate should be able to route broader tasks to Codex when model quality matters and API spend must be avoided.

3. **OpenClaw becomes more central.**
   Craig already has a strong OpenClaw setup. OpenClaw is TypeScript-heavy, local-first, channel-rich, skill-based, and supports multi-agent setups. It should be used as a resident agent substrate rather than treated as a minor adapter.

4. **Multiple OpenClaw agent instances/profiles are now the preferred agent embodiment strategy.**
   Each major Syndicate agent can run as an isolated OpenClaw workspace/agent with its own identity, skills, tools, memory bindings, and NATS bridge. A single user-facing Concierge/OpenClaw instance handles external channels.

5. **Hermes is deferred as inspiration, not core.**
   Its self-improvement loop is valuable, but we can build the first self-improvement loop ourselves in TypeScript, using OpenClaw skill/workspace/card variants as the mutation surface.

6. **Letta moves from “later maybe” to “yes, use it.”**
   We are optimizing for build quality, resilience, and industrial strength, not the fastest hack. Letta becomes the stateful agent memory substrate, integrated through a Memory Broker so it plays well with NATS and the Mem-Palace.

7. **NATS moves to day one.**
   Instead of starting with an in-process bus, v0.5 uses NATS/JetStream from the beginning. The message mesh is core to the thesis, not later infrastructure.

8. **Memory becomes explicitly tiered.**
   Use Letta for durable stateful agent memory, Postgres/pgvector for retrieval/indexing and metadata, and Markdown/MDX Mem-Palace for promoted collective wisdom.

9. **Mastra remains the TypeScript agent/workflow framework to try first.**
   It becomes the Society/Syndicate coordinator and workflow layer, not necessarily the embodied agent runtime for every agent.

10. **Model routing becomes capability routing.**
    The key question is not “which model should answer?” but “which resident capability should handle this task?”

---

## 2. Load-bearing architecture thesis

The strongest version of this system is:

> **A network of persistent OpenClaw-backed agents coordinated by a TypeScript Syndicate Core over NATS, using Codex OAuth and local Qwen for low-cost reasoning/execution, Letta for durable memory, Postgres/pgvector + Markdown Mem-Palace for collective wisdom, and Mastra for mission/workflow orchestration.**

That sentence is dense. In plain English:

- **OpenClaw** gives the agents bodies.
- **NATS** gives them a nervous system.
- **Mastra** gives the mission loop.
- **Codex OAuth** gives them high-quality reasoning without direct API cost.
- **Local Qwen** gives cheap/background reasoning when quality pressure is lower.
- **Letta** gives agents long-term memory.
- **Postgres/pgvector** gives the system durable state and retrieval.
- **Markdown Mem-Palace** gives the society a curated collective wiki.
- **MCP** gives them tools.
- **Syndicate Core** ties the whole thing together.

---

## 3. System goals

### Primary goals

1. **Do real work locally.**
   The prototype must produce useful artifacts on the Dell tower without needing paid deployment.

2. **Use the existing OpenClaw setup instead of bypassing it.**
   The system should build on Craig’s working OpenClaw investment.

3. **Avoid API spend.**
   Prefer Codex OAuth and local Qwen wherever feasible. Use API calls only as optional fallback or later upgrade.

4. **Keep the stack TypeScript-first.**
   Use Python only where the value is overwhelming or isolated behind an adapter.

5. **Make agents persistent.**
   Agents should have identity, memory, tools, work history, channels, and improvement trajectories.

6. **Use machine-native communication.**
   Agents coordinate through typed events, not human-style meetings and performative chatter.

7. **Produce artifacts.**
   A mission is successful only when it produces a useful artifact, decision, patch, insight, or automation.

8. **Improve from experience.**
   Every run should create telemetry, scores, lessons, and proposed improvements.

9. **Stay local-first but future-deployable.**
   Build in a way that can later move pieces to Vercel/cloud, but do not optimize for deployment before the local system works.

---

## 4. Non-goals

- No Microsoft products in the core.
- No API-cost-dependent architecture.
- No Notion dependency for v0.5.
- No Vercel deployment requirement for v0.5.
- No enterprise governance theatre.
- No multi-agent chaos with no artifact output.
- No single monolithic super-agent.
- No silent self-mutation of critical behavior.
- No direct exposure of every tool to every agent.
- No “everything goes into memory” junk drawer.

---

## 5. Recommended v0.5 stack

| Concern | v0.5 Recommendation | Why |
|---|---|---|
| Agent embodiment | **OpenClaw agent workspaces / instances** | Already local, TypeScript-heavy, channel-rich, skill-based, and compatible with Craig’s setup. |
| Mission/workflow orchestration | **Mastra** | TypeScript-native agent/workflow framework; good fit for Next.js/Node future. |
| Communication mesh | **NATS + JetStream** | Real pub/sub, replay, durable event streams; core to machine-native communication. |
| High-quality model execution | **Codex CLI via ChatGPT/Codex OAuth** | Avoids direct API spend; already proven in Craig’s Paperclip setup. |
| Cheap/background model execution | **Local Qwen via model broker** | Local fallback for low-risk or high-volume work. |
| Long-term agent memory | **Letta** | Purpose-built stateful memory with agent-editable memory blocks and persistent history. |
| Collective memory | **Markdown/MDX Mem-Palace + Postgres/pgvector** | Curated collective wisdom, searchable, linkable, versionable. |
| System database | **Postgres** | Durable missions, events, artifacts, agents, memory metadata, scores. |
| Embeddings/vector | **pgvector initially; Qdrant optional later** | pgvector keeps local ops simple; Qdrant later if retrieval scale/quality demands it. |
| Tools | **MCP TypeScript SDK + Tool Broker** | Standard tool ABI with central permissioning and event logging. |
| Local UI | **Next.js console** | Future Vercel-compatible, but runs locally. |
| Self-improvement | **Custom TS loop first** | Build the Hermes-like loop ourselves around cards, OpenClaw skills, Letta memory, evals, and NATS traces. |
| Future Notion bridge | Deferred | Valuable later, not core to prototype. |
| Future Vercel deployment | Deferred | Keep compatible, do not spend yet. |

---

## 6. Architecture overview

```mermaid
flowchart TB
  U["Craig / Operator"] --> Console["Local Next.js Console"]
  U --> CLI["CLI / Local Commands"]

  Console --> Core["Syndicate Core<br/>TypeScript / Node"]
  CLI --> Core

  Core --> Mastra["Mastra<br/>mission + workflow orchestration"]
  Core --> NATS["NATS + JetStream<br/>event mesh + replay"]
  Core --> DB["Postgres + pgvector<br/>state + retrieval + metadata"]
  Core --> MCP["Tool Broker + MCP<br/>controlled action layer"]
  Core --> MemBroker["Memory Broker"]

  Mastra --> Composer["Composer<br/>deals a hand from deck"]
  Mastra --> Missions["Mission Engine<br/>plan / dispatch / reconcile"]

  Missions --> NATS

  subgraph Agents["Resident OpenClaw Agents"]
    OC1["OpenClaw: Researcher"]
    OC2["OpenClaw: Critic"]
    OC3["OpenClaw: Editor"]
    OC4["OpenClaw: Coder"]
    OC5["OpenClaw: Memory Keeper"]
    OC6["OpenClaw: Concierge"]
  end

  NATS <--> OC1
  NATS <--> OC2
  NATS <--> OC3
  NATS <--> OC4
  NATS <--> OC5
  NATS <--> OC6

  Core --> CodexBroker["Codex Broker<br/>OAuth / CLI / MCP"]
  Core --> QwenBroker["Local Qwen Broker<br/>queued local inference"]

  OC1 --> CodexBroker
  OC2 --> CodexBroker
  OC3 --> CodexBroker
  OC4 --> CodexBroker
  OC5 --> QwenBroker

  MemBroker --> Letta["Letta<br/>stateful agent memory"]
  MemBroker --> Palace["Markdown / MDX Mem-Palace<br/>collective wisdom"]
  MemBroker --> DB

  NATS --> Improvement["Self-Improvement Loop<br/>trace → score → variant → test → promote"]
  Improvement --> Deck["Deck of Cards<br/>agents / skills / tools / memory / comms / missions"]
  Deck --> Composer

  MCP --> Tools["Filesystem / Web / Git / Browser / APIs / n8n / future Notion"]
  Improvement --> Palace
```

---

## 7. Core vocabulary

| Term | Plain-English meaning |
|---|---|
| **Syndicate Chassis** | The whole local agent habitat/runtime. |
| **Society** | The generic internal runtime metaphor: agents living and working together. |
| **Agent** | A persistent worker with identity, tools, memory, channels, and skills. |
| **OpenClaw Agent** | The embodied local runtime/profile/workspace for one resident agent. |
| **Card** | A small Markdown/YAML unit describing one agent, skill, tool, memory scope, comms pattern, mission, team, or norm. |
| **Deck** | Versioned library of cards. |
| **Hand** | A just-in-time composition of cards for a mission. |
| **Composer** | The agent/workflow that selects the right hand for a mission. |
| **Play** | A hand in motion: agents executing a mission. |
| **Mission** | A goal + context + artifact target + scoring function. |
| **Artifact** | Useful output: brief, spec, code patch, memo, dashboard, decision, runbook, automation. |
| **Memory Broker** | The layer that decides what goes into Letta, Postgres/vector, Mem-Palace, or nowhere. |
| **Codex Broker** | The queue/scheduler that lets multiple agents use local Codex OAuth without stampeding the CLI. |
| **Capability Router** | Routes work to Codex, Qwen, OpenClaw, Mastra, Letta, MCP tools, etc. |
| **Improvement Loop** | The TS-built loop that scores runs and proposes card/skill/memory changes. |

---

## 8. OpenClaw as resident agent substrate

### Decision

Use **OpenClaw as the preferred resident agent body** for v0.5.

This is a change from treating OpenClaw as only a peripheral adapter.

OpenClaw is useful because it already has:

- local assistant runtime;
- gateway;
- channels;
- skills;
- plugins/tools;
- workspace model;
- per-agent and shared skill concepts;
- ChatGPT/Codex subscription OAuth support;
- TypeScript-heavy codebase;
- local-first posture;
- Craig’s existing investment.

### Does each agent get a separate OpenClaw instance?

**Recommendation: yes, but with nuance.**

For v0.5, treat each major persistent agent as an **isolated OpenClaw agent workspace/profile**, not necessarily a completely separate machine-scale service unless required.

The practical hierarchy:

```text
Option A — Single OpenClaw gateway, multiple agent workspaces/profiles
Preferred if OpenClaw supports the needed isolation cleanly.

Option B — Multiple OpenClaw processes/instances, one per agent
Use when per-agent workspace/profile isolation is not enough.

Option C — One shared OpenClaw assistant for all roles
Reject for core agents; too much identity/memory/tool contamination.
```

The architecture should support **A or B**, but implement with the least operational burden that preserves isolation.

### Recommended local agent lineup

```text
openclaw.concierge
openclaw.researcher
openclaw.critic
openclaw.editor
openclaw.coder
openclaw.memory-keeper
openclaw.skillsmith
```

### Agent responsibilities

| Agent | Role |
|---|---|
| **Concierge** | Human-facing entry point; routes requests; posts summaries; connects future channels. |
| **Researcher** | Finds evidence, explores sources, gathers context. |
| **Critic** | Finds gaps, hallucinations, weak logic, source problems, risk. |
| **Editor** | Turns work into usable artifacts. |
| **Coder** | Uses Codex heavily; builds/patches repos. |
| **Memory Keeper** | Promotes lessons into Letta/Mem-Palace; prevents memory garbage. |
| **Skillsmith** | Proposes skill/card improvements from run traces. |

### Why not one OpenClaw agent?

Because one agent with all skills, all memory, and all roles becomes mush.

The point of a society is role-sharpness:

- Researcher should be curious and broad.
- Critic should be adversarial.
- Editor should be concise and artifact-oriented.
- Coder should be implementation-focused.
- Memory Keeper should be conservative.
- Concierge should be personable and routing-oriented.

A single all-purpose assistant blends these modes together and gets worse over time.

### Why not dozens of agents immediately?

Because each agent adds:

- process/state complexity;
- memory complexity;
- tool permission complexity;
- NATS traffic;
- coordination overhead;
- debugging surface.

Start with 4–6 persistent agents, then expand.

---

## 9. Codex OAuth as primary cost-control backend

### Decision

Use **Codex CLI with ChatGPT/Codex OAuth** as a first-class local execution backend.

Not only for coding.

Codex can reason, summarize, draft, inspect logs, transform artifacts, plan, and call tools. Craig’s Paperclip setup already proved non-coding Codex-backed agents can work.

### Boundary

Codex is not merely a “model.”

It is a **resident capability**.

It has:

- reasoning;
- local command execution;
- file awareness;
- repo awareness;
- MCP support;
- JSONL event output;
- structured output;
- sandbox controls;
- saved ChatGPT auth;
- resumable sessions.

### Core pattern

```text
Agent submits task
→ Capability Router classifies task
→ Codex Broker queues it
→ Codex runs via exec or MCP
→ JSONL events stream back
→ events are normalized to NATS
→ final output becomes artifact/result
```

### Two integration modes from day one

#### Mode 1 — `codex exec`

Use for discrete, scriptable tasks.

```bash
codex exec --json --sandbox workspace-write "Analyze this mission packet and produce a brief."
```

Strengths:

- easy to automate;
- JSONL event stream;
- can pipe prompts/context;
- can request structured outputs;
- good for tasks that start and finish.

#### Mode 2 — `codex mcp-server`

Use when other agents/frameworks need Codex as a callable tool.

```bash
codex mcp-server
```

Strengths:

- exposes Codex as MCP tools;
- works inside multi-agent frameworks;
- supports conversation continuation;
- better for interactive/ongoing agent collaboration.

### Codex Broker

Do not let every OpenClaw instance independently hammer Codex.

Build a central broker:

```text
Codex Broker
  - accepts task packets
  - queues requests
  - enforces concurrency
  - assigns session IDs
  - chooses exec vs MCP mode
  - captures JSONL events
  - extracts file changes/artifacts
  - writes traces to NATS/Postgres
  - resumes sessions when needed
```

### Suggested queue policy

```yaml
codex_broker:
  concurrency:
    default: 1
    max: 2
  queue:
    strategy: priority_fifo
    max_pending: 100
  priorities:
    human_blocking: 100
    active_mission: 80
    coding_patch: 70
    research_synthesis: 50
    background_reflection: 20
  sandbox:
    default: read-only
    workspace_write_for:
      - coding
      - artifact_generation
      - repo_patch
    danger_full_access: disabled_by_default
  auth:
    primary: chatgpt_oauth
    fallback: none_for_v0
```

### Pushback

Codex OAuth is attractive because it avoids direct API spend, but it is not magic infinite free compute.

Watch-outs:

- session/rate limits may apply;
- CLI tasks may be slower than direct model calls;
- multiple simultaneous agents can create contention;
- OAuth tokens are sensitive;
- automation should not expose `~/.codex/auth.json`;
- local tasks need sandbox discipline.

The broker is not bureaucracy. It is how we keep multiple agents from turning one Codex account into a traffic accident.

---

## 10. Local Qwen as cheap/background model backend

### Decision

Use local Qwen as the **cheap/background reasoning lane**, not as the only intelligence.

The model itself does not “queue tasks.” The **serving and broker layer** queues tasks.

### Pattern

```text
Agent submits low-risk task
→ Capability Router marks task as local-ok
→ Qwen Broker queues task
→ local inference runs
→ result returns to agent
→ event logged
```

### Good Qwen use cases

- classification;
- routing;
- summarizing internal logs;
- memory candidate extraction;
- tag generation;
- cheap first-pass critique;
- low-stakes drafting;
- topic clustering;
- embedding-adjacent transformations;
- background retrospection.

### Bad Qwen use cases

- high-stakes architecture decisions;
- subtle synthesis;
- final polished artifacts;
- complex tool planning;
- tasks that require high instruction fidelity;
- tasks where hallucination cost is high.

### Suggested routing rule

```text
Use Qwen when:
  task is cheap + bounded + reversible + low risk.

Use Codex when:
  task is important + complex + requires strong reasoning/tool use + direct API spend is unacceptable.

Use future paid API/Vercel AI Gateway when:
  deployment matures and budget exists.
```

---

## 11. Mastra as TypeScript mission/workflow layer

### Decision

Try **Mastra** as the TypeScript-native orchestration/workflow layer.

Mastra should not replace OpenClaw. It coordinates the mission system around OpenClaw agents.

Use Mastra for:

- mission workflows;
- step orchestration;
- human-in-the-loop checkpoints;
- tool integration;
- agent workflow definitions;
- workflow retries;
- eval hooks;
- console integration.

Use OpenClaw for:

- persistent resident agents;
- channels;
- per-agent skills;
- local assistant runtime;
- agent workspaces.

Use NATS for:

- inter-agent events;
- durable event streams;
- replay;
- task/result topics.

### Why Mastra + OpenClaw together?

Because they solve different problems.

```text
Mastra = mission orchestration and TypeScript workflow brain.
OpenClaw = embodied resident assistants with skills/channels/local runtime.
NATS = communication bloodstream.
```

---

## 12. NATS from day one

### Decision

Use **NATS + JetStream** from day one.

The machine-native communication layer is central to the architecture. Starting with NATS avoids rewriting the event substrate later and forces good habits early.

### Why NATS

- lightweight;
- local-friendly;
- works with Node/TypeScript clients;
- supports pub/sub;
- supports request/reply;
- JetStream supports durable streams and replay;
- maps cleanly to `agent.*`, `mission.*`, `team.*`, `signal.*`, `memory.*`, `artifact.*`.

### Local topology

```text
nats-server
  - JetStream enabled
  - local-only bind initially
  - Docker Compose service
  - file-backed storage
```

### Subject taxonomy

```text
agent.<agent_id>.heartbeat
agent.<agent_id>.status
agent.<agent_id>.action
agent.<agent_id>.thought        # opt-in
agent.<agent_id>.inbox

team.<team_id>.chat
team.<team_id>.context
team.<team_id>.decision

mission.<mission_id>.created
mission.<mission_id>.task
mission.<mission_id>.result
mission.<mission_id>.status
mission.<mission_id>.blocked
mission.<mission_id>.completed

signal.<domain>.<event>
signal.approval.required
signal.source.found
signal.memory.candidate
signal.tool.risk

artifact.<artifact_id>.created
artifact.<artifact_id>.updated
artifact.<artifact_id>.reviewed

memory.<scope>.candidate
memory.<scope>.promoted
memory.<scope>.rejected

codex.task.queued
codex.task.started
codex.task.event
codex.task.completed
codex.task.failed

openclaw.<agent_id>.request
openclaw.<agent_id>.response
openclaw.<agent_id>.event

improvement.proposal.created
improvement.proposal.tested
improvement.proposal.promoted
```

### Event envelope

```ts
type SyndicateEvent<T = unknown> = {
  eventId: string;
  eventType: string;
  version: "0.5";
  timestamp: string;
  source: {
    component: "core" | "openclaw" | "codex" | "mastra" | "letta" | "tool" | "qwen";
    agentId?: string;
    instanceId?: string;
  };
  mission?: {
    missionId: string;
    runId: string;
    taskId?: string;
  };
  causality: {
    traceId: string;
    parentEventId?: string;
    correlationId?: string;
  };
  visibility: "operator" | "team" | "agent-private" | "system";
  risk: "low" | "medium" | "high" | "critical";
  payload: T;
};
```

### Streams

```yaml
streams:
  SYNDICATE_EVENTS:
    subjects:
      - agent.*.*
      - team.*.*
      - mission.*.*
      - signal.*.*
      - artifact.*.*
      - memory.*.*
      - codex.*.*
      - openclaw.*.*
      - improvement.*.*
    retention: limits
    max_age: 30d
    storage: file

  SYNDICATE_AUDIT:
    subjects:
      - tool.*.*
      - approval.*.*
      - security.*.*
    retention: limits
    max_age: 180d
    storage: file

  SYNDICATE_DLQ:
    subjects:
      - deadletter.>
    retention: limits
    max_age: 30d
    storage: file
```

---

## 13. Memory architecture

### Decision

Use a **tiered memory architecture**:

```text
Letta = durable stateful agent memory
Postgres/pgvector = memory metadata + retrieval substrate
Markdown/MDX Mem-Palace = promoted collective wisdom
NATS/JetStream = memory event stream
Artifacts = concrete outputs
```

### The key memory principle

> Not all remembered things deserve to become collective wisdom.

Memory must be promoted, not dumped.

### Memory tiers

| Tier | Name | Store | Purpose |
|---|---|---|---|
| M0 | Raw events | NATS/JetStream + Postgres | Everything that happened. |
| M1 | Agent-private/scoped memory | Letta + pgvector metadata | Role-specific heuristics, preferences, habits, failures. |
| M2 | Team memory | Postgres/pgvector + Letta shared blocks where useful | Shared working context across agents. |
| M3 | Collective Mem-Palace | Markdown/MDX + embeddings | Curated society wisdom. |
| M4 | Canon / Constitution | Git-backed Markdown cards | Stable principles, rules, standards. |
| M5 | Craig model | Letta + Mem-Palace | Preferences, taste, working style, recurring corrections. |

### Should everything be collective wiki?

No.

That creates memory pollution.

Bad collective memory looks like:

```text
every half-baked observation
every failed thought
every transient task detail
every tool error
every agent-specific quirk
every outdated source
every hallucinated lesson
```

Good collective memory looks like:

```text
tested patterns
operator-approved preferences
reusable principles
stable facts
working examples
proven heuristics
reference artifacts
decision records
```

### Virtue of private/scoped agent memory

“Private” does **not** mean hidden from Craig.

It means **scoped by default**.

Why useful:

1. **Preserves role sharpness.**
   The Critic should remember failure modes. The Editor should remember style standards. The Researcher should remember source heuristics. Mixing all of that into one collective soup makes agents less distinct.

2. **Prevents contamination.**
   A bad memory from one agent should not instantly affect every agent.

3. **Supports experimentation.**
   One agent can try a new heuristic without polluting the society.

4. **Improves retrieval.**
   Smaller scoped memory means less irrelevant context.

5. **Enables promotion.**
   Lessons can graduate from private → team → collective when proven.

### Memory promotion pipeline

```mermaid
flowchart LR
  Raw["Raw run events"] --> Candidate["Memory candidate"]
  Candidate --> Scope["Scope decision"]
  Scope --> Private["Agent memory<br/>Letta"]
  Scope --> Team["Team memory<br/>pgvector / shared block"]
  Scope --> Palace["Mem-Palace proposal"]
  Palace --> Review["Operator / Memory Keeper review"]
  Review --> Promote["Promote to collective wiki"]
  Review --> Reject["Reject / keep raw only"]
```

### Memory Broker

All memory writes go through the Memory Broker.

```ts
type MemoryDecision = {
  candidateId: string;
  sourceEventIds: string[];
  proposedText: string;
  proposedScope:
    | "agent-private"
    | "team"
    | "collective-palace"
    | "canon"
    | "discard";
  confidence: number;
  reason: string;
  requiresHumanApproval: boolean;
};
```

### Letta use

Use Letta for:

- persistent agent identity memory;
- agent-specific preference and behavior memory;
- shared blocks when multiple agents need the same context;
- tool-call/message history retention;
- agent-editable memories;
- memory compaction/continuity;
- long-running agent state.

Letta should **not** replace:

- the collective Mem-Palace;
- the NATS event log;
- the Postgres mission database;
- the artifact store.

Letta is an agent memory engine, not the whole society memory system.

### Mem-Palace design

The Mem-Palace is a Markdown/MDX knowledge base shaped for LLM retrieval and human understanding.

Influences:

- Karpathy-style LLM wiki / llm-readable knowledge;
- cards as small composable units;
- Markdown as durable, git-backed text;
- backlinks / graph links;
- retrieval-optimized summaries;
- examples and anti-examples.

Suggested structure:

```text
mem-palace/
  index.md
  craig/
    preferences.md
    style.md
    corrections.md
    decision-patterns.md
  society/
    principles.md
    operating-rules.md
    agent-roles.md
    failure-modes.md
  skills/
    source-verification.md
    architecture-critique.md
    synthesis-writing.md
    codex-tasking.md
  missions/
    research-briefs.md
    architecture-reviews.md
    coding-squad.md
  examples/
    excellent-artifacts.md
    bad-artifacts.md
  decisions/
    adr-0001-use-openclaw-agents.md
    adr-0002-use-letta.md
    adr-0003-use-nats-day-one.md
```

Each page should include:

```yaml
---
id: mem.society.failure-modes
type: mem-palace-page
scope: collective
last_reviewed: 2026-05-14
owners: [memory-keeper]
embedding: true
status: active
---
```

Suggested page format:

```markdown
# Source Verification

## One-sentence rule
Prefer primary sources; use secondary sources only for context or triangulation.

## When to apply
- research briefs
- architecture reviews
- market scans

## Procedure
1. Identify original source.
2. Check date.
3. Check institutional authority.
4. Separate claim from interpretation.
5. Record confidence.

## Good examples
...

## Bad examples
...

## Failure modes
...

## Related
- [[architecture-critique]]
- [[research-briefs]]
```

---

## 14. Custom TypeScript self-improvement loop

### Decision

Build our own **Hermes-inspired self-improvement loop in TypeScript**.

Do not depend on Hermes for v0.5.

Hermes is valuable as a conceptual reference because it emphasizes skills, memory, and self-improvement. But given the TypeScript/OpenClaw direction, the first implementation should be native to Syndicate Chassis.

### Improvement surfaces

The system can improve:

- `agent.card.md`
- `skill.card.md`
- `tool.card.md`
- `comms.card.md`
- `memory.card.md`
- `mission.card.md`
- OpenClaw `SKILL.md` files
- OpenClaw agent workspace instructions/config
- Codex task templates
- retrieval prompts
- artifact templates
- routing rules
- memory promotion rules

### Improvement loop

```mermaid
flowchart LR
  Run["Mission run"] --> Trace["Trace + events"]
  Trace --> Score["Score outcome"]
  Score --> Diagnose["Diagnose failure/success"]
  Diagnose --> Propose["Propose card/skill/memory variant"]
  Propose --> Sandbox["Test in sandbox / replay"]
  Sandbox --> Compare["Compare to baseline"]
  Compare --> Review["Craig / Memory Keeper approval"]
  Review --> Promote["Promote variant"]
  Promote --> Deck["Update deck / workspace"]
  Deck --> Run
```

### Scoring dimensions

Every mission should score on multiple dimensions:

```yaml
score:
  artifact_quality: 0-1
  usefulness_to_craig: 0-1
  factuality: 0-1
  source_quality: 0-1
  novelty: 0-1
  actionability: 0-1
  cost: numeric
  latency: numeric
  tool_safety: 0-1
  memory_value: 0-1
```

### Improvement proposal

```ts
type ImprovementProposal = {
  proposalId: string;
  missionId: string;
  sourceRunId: string;
  target:
    | "agent.card"
    | "skill.card"
    | "tool.card"
    | "comms.card"
    | "memory.card"
    | "mission.card"
    | "openclaw.skill"
    | "codex.template"
    | "mem-palace.page";
  changeType: "create" | "modify" | "deprecate" | "promote" | "merge";
  rationale: string;
  expectedBenefit: string;
  risk: "low" | "medium" | "high";
  patch: string;
  testPlan: string;
  status: "proposed" | "testing" | "approved" | "rejected" | "promoted";
};
```

### What this looks like in practice

Example: after a weak research run, the Critic identifies that source verification was shallow.

The Skillsmith proposes:

```text
Modify skill.source-verification.v1
Add rule: separate source discovery from claim verification.
Add checklist: primary source, date, conflict check, confidence label.
Add anti-pattern: vendor blog used as sole authority.
```

Then:

```text
proposal created
→ tested on prior runs
→ Memory Keeper reviews
→ Craig approves
→ skill.card.md updates
→ OpenClaw Researcher workspace skill syncs
```

### Pushback

Self-improvement without evals becomes self-delusion.

Minimum viable improvement loop requires:

- run trace;
- artifact;
- score;
- proposed change;
- baseline comparison;
- approval gate;
- rollback.

No silent mutation of core behavior.

---

## 15. Capability Router

### Decision

Replace “model router” with **Capability Router**.

The task is not just to choose a model. It is to choose the best resident capability.

### Routing targets

| Task type | Primary route | Secondary route |
|---|---|---|
| Repo patch / code change | Codex Broker | OpenClaw Coder |
| General high-quality reasoning | Codex Broker | OpenClaw specialist |
| Cheap classification/tagging | Local Qwen | Codex Broker |
| Channel/human interaction | OpenClaw Concierge | Next.js console |
| Mission orchestration | Mastra | Syndicate Core |
| Tool action | MCP Tool Broker | OpenClaw tool/plugin |
| Persistent memory write | Memory Broker → Letta | Postgres |
| Collective wisdom write | Memory Broker → Mem-Palace proposal | Craig approval |
| Skill improvement | Skillsmith loop | Codex Broker |
| Artifact polish | Editor Agent | Codex Broker |

### Routing object

```ts
type CapabilityRoute = {
  taskId: string;
  taskType:
    | "research"
    | "critique"
    | "synthesis"
    | "coding"
    | "memory"
    | "tool_action"
    | "routing"
    | "artifact"
    | "reflection";
  preferredCapability:
    | "codex"
    | "qwen"
    | "openclaw"
    | "mastra"
    | "mcp"
    | "letta"
    | "human";
  fallbackCapability?: string;
  costClass: "free_local" | "subscription" | "paid_api";
  risk: "low" | "medium" | "high" | "critical";
  requiresApproval: boolean;
  maxLatencyMs?: number;
};
```

---

## 16. Tool layer

### Decision

Use MCP, but all tool use goes through a **Tool Broker**.

MCP gives the protocol. The Tool Broker gives the society policy.

### Tool risk classes

| Risk | Examples | Behavior |
|---|---|---|
| Low | read file, search memory, summarize artifact | auto allowed |
| Medium | web search, fetch URL, create draft | logged, usually allowed |
| High | write file, modify repo, send message, update external system | approval or sandbox |
| Critical | delete, spend money, send email externally, expose secrets, shell full access | blocked or explicit approval |

### Tool Broker responsibilities

- per-agent allowlists;
- mission-scoped permissions;
- risk classification;
- approval checks;
- secret redaction;
- event logging;
- sandbox routing;
- rate limiting;
- output validation;
- replay metadata.

### MCP servers to start with

```text
filesystem
git
browser/web
codex
openclaw
memory
artifact-writer
nats-publisher
```

Future:

```text
notion
gmail
calendar
github
n8n
linear
slack/discord/telegram
```

---

## 17. Agent Chassis spec v0.5

### `agent.card.md`

```yaml
---
id: agent.researcher
name: Researcher
runtime: openclaw
workspace: ./workspaces/researcher
instance:
  strategy: shared-gateway-or-dedicated-process
  port: 18791
role: Finds and validates information for missions.
default_capability:
  primary: codex
  fallback: qwen
skills:
  - skill.source-discovery.v1
  - skill.source-verification.v1
  - skill.research-notes.v1
tools:
  - tool.web-search.read
  - tool.browser.read
  - tool.memory.read
  - tool.artifact.write-notes
memory:
  letta_agent_id: letta.researcher
  scopes:
    - agent-private
    - team-research
    - craig-model-read
channels:
  publishes:
    - agent.researcher.status
    - signal.source.found
    - mission.*.result
  subscribes:
    - mission.*.task
    - team.research.chat
permissions:
  shell: false
  external_write: false
  max_codex_concurrency: 1
  can_request_human_approval: true
quality_bar:
  - Separate claims from evidence.
  - Prefer primary sources.
  - Mark confidence.
  - Do not promote memory directly.
---
# Instructions

You are the Researcher. Your job is to discover, triage, and summarize evidence.
You do not write the final artifact unless asked. You produce source packs and finding notes.
```

### `team.card.md`

```yaml
---
id: team.research-pod
name: Research Pod
mission_archetypes:
  - research-brief
  - architecture-review
  - market-scan
agents:
  - agent.concierge
  - agent.researcher
  - agent.critic
  - agent.editor
  - agent.memory-keeper
process: graph
runtime: mastra
channels:
  team_chat: team.research.chat
  decisions: team.research.decision
  context: team.research.context
default_capability_policy:
  high_quality: codex
  cheap_background: qwen
  coding: codex
memory:
  shared_scope: team-research
  palace_sections:
    - mem-palace/skills/source-verification.md
    - mem-palace/society/failure-modes.md
---
```

### `mission.card.md`

```yaml
---
id: mission.architecture-review
name: Architecture Review
artifact_type: architecture-memo
default_team: team.research-pod
success_criteria:
  - identifies gaps
  - provides ranked recommendations
  - includes tradeoffs
  - produces actionable next steps
scoring:
  artifact_quality: rubric
  usefulness_to_craig: human_or_llm_judge
  actionability: rubric
  cost: measured
  latency: measured
  memory_value: retrospective
routing:
  primary_capability: codex
  local_fallback: qwen
---
```

---

## 18. Local deployment topology

### Docker Compose services

```yaml
services:
  postgres:
    image: pgvector/pgvector:pg16
    ports: ["5432:5432"]
    volumes:
      - ./data/postgres:/var/lib/postgresql/data

  nats:
    image: nats:latest
    command: ["-js", "-sd", "/data", "-m", "8222"]
    ports:
      - "4222:4222"
      - "8222:8222"
    volumes:
      - ./data/nats:/data

  letta:
    image: letta/letta:latest
    ports: ["8283:8283"]
    volumes:
      - ./data/letta:/data

  # Optional local model service
  # ollama:
  #   image: ollama/ollama
  #   ports: ["11434:11434"]
  #   volumes:
  #     - ./data/ollama:/root/.ollama
```

### Local processes

```text
pnpm dev:console      # Next.js console
pnpm dev:api          # Syndicate Core API
pnpm dev:workers      # NATS workers / routers
pnpm dev:openclaw     # OpenClaw gateway(s)
pnpm dev:codex        # Codex broker
```

### Port suggestions

```text
18789  OpenClaw Concierge gateway
18791  Researcher
18792  Critic
18793  Editor
18794  Coder
18795  Memory Keeper
3000   Next.js console
4000   Syndicate Core API
4222   NATS
8222   NATS monitoring
5432   Postgres
8283   Letta
11434  Ollama/Qwen, optional
```

---

## 19. Repo structure

```text
syndicate-chassis/
  apps/
    console/                    # Next.js local console
    api/                        # Node/Fastify/Hono API service
    workers/                    # NATS consumers/producers

  packages/
    core/
      src/
        agents/
        missions/
        composer/
        decks/
        cards/
        runtime/
        capability-router/
        approvals/
        artifacts/
        scoring/
    nats/
      src/
        client.ts
        subjects.ts
        streams.ts
        event-envelope.ts
    codex-broker/
      src/
        exec-runner.ts
        mcp-client.ts
        queue.ts
        jsonl-normalizer.ts
    openclaw-adapter/
      src/
        instance-manager.ts
        workspace-sync.ts
        nats-bridge.ts
        skill-sync.ts
    memory-broker/
      src/
        letta-client.ts
        pgvector-store.ts
        palace-writer.ts
        promotion-policy.ts
    tool-broker/
      src/
        mcp.ts
        permissions.ts
        approvals.ts
        sandbox.ts
    mastra-runtime/
      src/
        workflows/
        agents/
        tools/
    qwen-broker/
      src/
        queue.ts
        local-client.ts

  decks/
    agents/
    teams/
    missions/
    skills/
    tools/
    comms/
    memory/
    culture/

  mem-palace/
    index.md
    craig/
    society/
    skills/
    missions/
    decisions/
    examples/

  workspaces/
    openclaw/
      concierge/
      researcher/
      critic/
      editor/
      coder/
      memory-keeper/
      skillsmith/

  artifacts/
    missions/
    runs/

  data/
    postgres/
    nats/
    letta/
    logs/

  docker-compose.yml
  package.json
  pnpm-workspace.yaml
  README.md
```

---

## 20. Postgres schema sketch

```sql
create table agents (
  id text primary key,
  name text not null,
  runtime text not null,
  workspace_path text,
  letta_agent_id text,
  status text not null default 'inactive',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table missions (
  id text primary key,
  name text not null,
  objective text not null,
  status text not null,
  team_id text,
  artifact_type text,
  created_at timestamptz default now(),
  completed_at timestamptz
);

create table runs (
  id text primary key,
  mission_id text references missions(id),
  status text not null,
  started_at timestamptz default now(),
  completed_at timestamptz,
  score jsonb
);

create table events (
  event_id text primary key,
  event_type text not null,
  version text not null,
  timestamp timestamptz not null,
  source jsonb not null,
  mission jsonb,
  causality jsonb not null,
  visibility text not null,
  risk text not null,
  payload jsonb not null
);

create table artifacts (
  id text primary key,
  mission_id text references missions(id),
  run_id text references runs(id),
  type text not null,
  title text not null,
  path text not null,
  status text not null,
  created_at timestamptz default now()
);

create table memory_candidates (
  id text primary key,
  source_event_ids text[],
  proposed_text text not null,
  proposed_scope text not null,
  confidence numeric,
  status text not null,
  created_at timestamptz default now()
);

create table improvement_proposals (
  id text primary key,
  mission_id text,
  run_id text,
  target text not null,
  change_type text not null,
  rationale text not null,
  patch text,
  status text not null,
  created_at timestamptz default now()
);
```

---

## 21. First MVP: Research / Architecture Pod

### Why this first

It matches Craig’s actual work:

- architecture critique;
- research synthesis;
- strategy memos;
- product/platform analysis;
- future-of-work / agentic systems thinking;
- artifact production.

It exercises all core primitives without requiring risky external actions.

### Agents

```text
Concierge
Researcher
Critic
Editor
Memory Keeper
Skillsmith
```

### Mission example

```text
Review and improve the Syndicate Chassis architecture based on Craig’s latest constraints.
```

### Flow

```mermaid
sequenceDiagram
  participant Craig
  participant Console
  participant Core
  participant NATS
  participant Researcher
  participant Critic
  participant Editor
  participant Memory
  participant Codex

  Craig->>Console: Create mission
  Console->>Core: Submit mission
  Core->>NATS: mission.created
  Core->>Researcher: Dispatch research task
  Researcher->>Codex: Request high-quality reasoning
  Codex-->>Researcher: Findings
  Researcher->>NATS: signal.source.found
  Core->>Critic: Dispatch critique task
  Critic->>NATS: mission.result critique
  Core->>Editor: Assemble artifact
  Editor->>NATS: artifact.created
  Core->>Memory: Extract memory candidates
  Memory->>Core: Propose memory/promotions
  Core->>Console: Final artifact + improvement proposals
```

### Done means

- Can create a mission locally.
- Agents receive tasks through NATS.
- At least two OpenClaw-backed agents participate.
- Codex Broker handles at least one queued task.
- Letta stores durable memory for at least one agent.
- Postgres stores mission/run/event/artifact records.
- Artifact is written to Markdown.
- Memory Keeper proposes at least one Mem-Palace update.
- Skillsmith proposes at least one card/skill improvement.
- Console shows mission status and final artifact.

---

## 22. Build phases

### P0 — Local spine

**Goal:** Make the core services run locally.

Build:

- Docker Compose: Postgres, NATS, Letta.
- Next.js console shell.
- Syndicate Core API.
- NATS client + event envelope.
- Basic event viewer.

Done:

- Local dashboard shows NATS/Postgres/Letta health.
- Can publish and view test events.

---

### P1 — Codex Broker

**Goal:** Route tasks through Codex OAuth safely.

Build:

- `codex exec --json` runner.
- JSONL normalizer.
- task queue.
- concurrency cap.
- sandbox defaults.
- structured output support.
- Codex MCP server experiment.

Done:

- Console submits a task.
- Codex runs locally.
- JSONL events are captured.
- Final output becomes an artifact.

---

### P2 — OpenClaw agent bridge

**Goal:** Use OpenClaw-backed agents as resident workers.

Build:

- workspace scaffolder;
- agent config generator;
- NATS bridge for OpenClaw request/response;
- per-agent skill sync;
- first two agents: Researcher and Critic.

Done:

- Researcher and Critic receive mission tasks and publish results through NATS.

---

### P3 — Letta + Memory Broker

**Goal:** Durable memory works without becoming garbage.

Build:

- Letta client integration;
- create Letta agents for Researcher/Critic/Memory Keeper;
- memory candidate extraction;
- memory promotion policy;
- Mem-Palace writer;
- pgvector metadata.

Done:

- Agent memory persists across runs.
- Memory Keeper can propose and approve/reject collective memory.

---

### P4 — Mastra mission runtime

**Goal:** Orchestrate real multi-step missions.

Build:

- Research Pod workflow;
- task graph;
- HITL approvals;
- retry/failure handling;
- scoring hooks.

Done:

- One mission goes through research → critique → edit → memory → improvement.

---

### P5 — Self-improvement loop

**Goal:** Create the Hermes-like loop in TS.

Build:

- run scorer;
- artifact rubric;
- failure classifier;
- improvement proposal generator;
- card/skill patcher;
- sandbox/replay test;
- promotion workflow.

Done:

- One skill/card improves from run evidence and is promoted.

---

### P6 — Local Qwen broker

**Goal:** Reduce Codex load for cheap tasks.

Build:

- Qwen queue;
- local inference wrapper;
- routing rules;
- quality threshold fallback to Codex.

Done:

- Background memory tagging/classification uses Qwen; high-quality tasks use Codex.

---

### P7 — Notion bridge later

Deferred.

---

### P8 — Vercel deployment later

Deferred.

---

## 23. Architecture Decision Records

### ADR-0001 — Use Syndicate Chassis as the system name

Decision: use **Syndicate Chassis** as the main name.  
Rationale: sharper than Society, better aligned with card/deck/hand/composer/play/evolution vocabulary.  
Society remains the generic metaphor for the runtime habitat.

---

### ADR-0002 — Use OpenClaw as resident agent substrate

Decision: use OpenClaw-backed agents for resident workers.  
Rationale: existing setup, TypeScript-heavy, local-first, skills/channels/gateway, per-agent skill controls.

---

### ADR-0003 — Use multiple OpenClaw agent workspaces/profiles

Decision: major agents get isolated OpenClaw workspaces/profiles/instances.  
Rationale: preserves role sharpness and memory/tool isolation.  
Implementation: prefer one gateway with multiple workspaces if enough; fall back to separate processes/ports.

---

### ADR-0004 — Use Codex OAuth as first-class backend

Decision: Codex Broker uses local Codex CLI OAuth.  
Rationale: avoids API spend and supports high-quality reasoning/execution.  
Constraint: central queue and concurrency limits required.

---

### ADR-0005 — Build TS self-improvement loop ourselves

Decision: do not depend on Hermes for v0.5.  
Rationale: stay TS/OpenClaw-native and mutate cards/skills/memory directly.  
Hermes remains reference architecture and possible later adapter.

---

### ADR-0006 — Use Letta now

Decision: integrate Letta from early prototype.  
Rationale: optimizing for quality/resilience/industrial strength; Letta handles durable stateful agent memory.

---

### ADR-0007 — Use NATS from day one

Decision: NATS/JetStream is core infrastructure from P0.  
Rationale: communication mesh is core to thesis; avoid replacing in-proc bus later.

---

### ADR-0008 — Use Postgres/pgvector + Markdown Mem-Palace

Decision: collective wisdom lives in Markdown/MDX Mem-Palace; Postgres/pgvector stores indexes and metadata.  
Rationale: human-readable, git-backed, LLM-shaped, retrievable, durable.

---

### ADR-0009 — Use Mastra

Decision: try Mastra as mission/workflow orchestration layer.  
Rationale: TS-native and compatible with local Next.js/Node and future Vercel patterns.

---

## 24. Risk register

| Risk | Why it matters | Mitigation |
|---|---|---|
| Codex OAuth contention | Multiple agents may queue too much work. | Central Codex Broker, priority queue, concurrency cap. |
| OpenClaw process sprawl | Many instances can become hard to manage. | Start with 4–6 agents; use shared gateway if possible; health monitor. |
| Memory pollution | Everything becomes “wisdom.” | Memory Broker, promotion stages, Memory Keeper, human approval for canon. |
| Tool abuse / unsafe actions | OpenClaw + tools can do real things. | Tool Broker, risk classes, sandbox, approvals. |
| Self-improvement drift | Agents mutate into worse versions. | Score, replay, test, approve, rollback. |
| NATS complexity | More infra than in-proc bus. | Keep local Docker setup simple; use typed envelope from day one. |
| Letta integration drag | Could slow first build. | Use Letta for memory only; keep Memory Broker interface clean. |
| Qwen quality limits | Local model may underperform. | Use for cheap tasks only; fallback to Codex. |
| OpenClaw third-party skill risk | Skills can be dangerous. | Prefer custom skills; scan/read third-party skills; sandbox. |
| Too much architecture before value | Build paralysis. | First MVP must produce useful research/architecture artifacts. |

---

## 25. Questions still worth deciding

1. **OpenClaw isolation mode:** can one gateway cleanly manage all agent workspaces, or do we need separate processes/ports per persistent agent?
2. **Codex Broker concurrency:** start at 1 or 2 simultaneous runs?
3. **Qwen serving layer:** Ollama first for simplicity, or vLLM for stronger queue/concurrency behavior?
4. **Letta hosting:** run Letta locally via Docker immediately, or use hosted Letta temporarily while local service stabilizes?
5. **Memory approval:** should Craig approve all collective Mem-Palace promotions initially, or delegate low-risk promotions to Memory Keeper?

---

## 26. What to build next

Recommended immediate build order:

```text
1. Local Docker spine: Postgres + NATS + Letta.
2. Next.js console shell.
3. Codex Broker with queue + JSONL capture.
4. NATS event envelope + event viewer.
5. OpenClaw Researcher + Critic workspaces.
6. Research/Architecture Pod mission workflow.
7. Memory Broker + Letta integration.
8. Markdown artifact writer.
9. Mem-Palace promotion flow.
10. Skillsmith self-improvement proposal loop.
```

The first working demo should be:

> Create a mission in the local console asking the Research/Architecture Pod to review this v0.5 architecture. Researcher, Critic, Editor, and Memory Keeper coordinate through NATS, use Codex where needed, produce a Markdown artifact, store memory in Letta, and propose one improvement to the deck.

---

## 27. Final v0.5 bet

> **Syndicate Chassis is a local-first, TypeScript-native agent habitat where OpenClaw-backed resident agents coordinate through NATS, use Codex OAuth and local Qwen for low-cost intelligence, store durable memory in Letta and a Markdown Mem-Palace, produce real artifacts, and improve themselves through a TS-built run-scoring and card/skill evolution loop.**

The practical wedge is not “yet another agent framework.”

The wedge is:

```text
persistent local agents
+ real communication mesh
+ low-cost intelligence routing
+ durable memory
+ artifact production
+ self-improving cards/skills
+ Craig-shaped operating model
```

That is worth building.
