import type { AgentDefinition } from "./types";

export const residentAgents: AgentDefinition[] = [
  {
    id: "openclaw.concierge",
    name: "Concierge",
    role: "concierge",
    runtime: "openclaw",
    workspacePath: "workspaces/openclaw/concierge",
    port: 18789,
    status: "inactive",
    responsibilities: [
      "Accept human missions",
      "Route requests",
      "Summarize progress and blockers"
    ],
    primaryCapability: "openclaw",
    fallbackCapability: "human",
    memoryScopes: ["agent-private", "craig-model-read"],
    toolAllowlist: ["tool.memory.read", "tool.artifact.read", "tool.mission.create"]
  },
  {
    id: "openclaw.researcher",
    name: "Researcher",
    role: "researcher",
    runtime: "openclaw",
    workspacePath: "workspaces/openclaw/researcher",
    port: 18791,
    status: "inactive",
    responsibilities: ["Gather evidence", "Separate claims from sources", "Mark confidence"],
    primaryCapability: "codex",
    fallbackCapability: "qwen",
    memoryScopes: ["agent-private", "team-research", "craig-model-read"],
    toolAllowlist: ["tool.web.read", "tool.browser.read", "tool.memory.read", "tool.artifact.write"]
  },
  {
    id: "openclaw.critic",
    name: "Critic",
    role: "critic",
    runtime: "openclaw",
    workspacePath: "workspaces/openclaw/critic",
    port: 18792,
    status: "inactive",
    responsibilities: ["Find weak logic", "Find missing evidence", "Surface risk"],
    primaryCapability: "codex",
    fallbackCapability: "qwen",
    memoryScopes: ["agent-private", "team-research"],
    toolAllowlist: ["tool.memory.read", "tool.artifact.read", "tool.artifact.annotate"]
  },
  {
    id: "openclaw.editor",
    name: "Editor",
    role: "editor",
    runtime: "openclaw",
    workspacePath: "workspaces/openclaw/editor",
    port: 18793,
    status: "inactive",
    responsibilities: ["Turn findings into artifacts", "Keep output readable", "Preserve uncertainty"],
    primaryCapability: "codex",
    fallbackCapability: "openclaw",
    memoryScopes: ["agent-private", "team-research", "craig-style"],
    toolAllowlist: ["tool.artifact.write", "tool.memory.read"]
  },
  {
    id: "openclaw.coder",
    name: "Coder",
    role: "coder",
    runtime: "openclaw",
    workspacePath: "workspaces/openclaw/coder",
    port: 18794,
    status: "inactive",
    responsibilities: ["Patch repos", "Run validation", "Keep diffs focused"],
    primaryCapability: "codex",
    fallbackCapability: "human",
    memoryScopes: ["agent-private", "repo-patterns"],
    toolAllowlist: ["tool.git.read", "tool.filesystem.write", "tool.command.sandboxed"]
  },
  {
    id: "openclaw.memory-keeper",
    name: "Memory Keeper",
    role: "memory-keeper",
    runtime: "openclaw",
    workspacePath: "workspaces/openclaw/memory-keeper",
    port: 18795,
    status: "inactive",
    responsibilities: ["Extract memory candidates", "Prevent memory junk", "Promote only durable lessons"],
    primaryCapability: "letta",
    fallbackCapability: "qwen",
    memoryScopes: ["agent-private", "team", "collective-palace"],
    toolAllowlist: ["tool.memory.read", "tool.memory.propose", "tool.artifact.read"]
  },
  {
    id: "openclaw.skillsmith",
    name: "Skillsmith",
    role: "skillsmith",
    runtime: "openclaw",
    workspacePath: "workspaces/openclaw/skillsmith",
    port: 18796,
    status: "inactive",
    responsibilities: ["Propose skill improvements", "Compare variants", "Keep changes reviewable"],
    primaryCapability: "codex",
    fallbackCapability: "qwen",
    memoryScopes: ["agent-private", "improvement-history"],
    toolAllowlist: ["tool.artifact.read", "tool.card.propose", "tool.memory.read"]
  }
];

export function getAgent(id: string): AgentDefinition | undefined {
  return residentAgents.find((agent) => agent.id === id);
}
