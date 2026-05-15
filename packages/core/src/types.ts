export type AgentStatus = "inactive" | "ready" | "busy" | "blocked";

export type AgentRole =
  | "concierge"
  | "researcher"
  | "critic"
  | "editor"
  | "coder"
  | "memory-keeper"
  | "skillsmith";

export type Capability =
  | "codex"
  | "qwen"
  | "openclaw"
  | "mastra"
  | "mcp"
  | "letta"
  | "human";

export type RiskLevel = "low" | "medium" | "high" | "critical";

export type MissionStatus =
  | "draft"
  | "queued"
  | "running"
  | "blocked"
  | "completed"
  | "failed";

export type ServiceStatus = "unknown" | "healthy" | "degraded" | "offline" | "not-configured";

export type AgentDefinition = {
  id: string;
  name: string;
  role: AgentRole;
  runtime: "openclaw";
  workspacePath: string;
  port?: number;
  status: AgentStatus;
  responsibilities: string[];
  primaryCapability: Capability;
  fallbackCapability?: Capability;
  memoryScopes: string[];
  toolAllowlist: string[];
};

export type MissionDefinition = {
  id: string;
  name: string;
  objective: string;
  status: MissionStatus;
  teamId: string;
  artifactType: string;
  successCriteria: string[];
  defaultCapabilities: Capability[];
};

export type ServiceHealth = {
  id: string;
  name: string;
  status: ServiceStatus;
  detail: string;
  url?: string;
};

export type ArtifactRecord = {
  id: string;
  missionId: string;
  runId: string;
  type: string;
  title: string;
  path: string;
  status: "draft" | "review" | "approved";
  createdAt: string;
};

export type MemoryCandidate = {
  id: string;
  sourceEventIds: string[];
  proposedText: string;
  proposedScope: "agent-private" | "team" | "collective-palace" | "canon" | "discard";
  confidence: number;
  reason: string;
  requiresHumanApproval: boolean;
};

export type ImprovementProposal = {
  id: string;
  missionId: string;
  runId: string;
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
  risk: RiskLevel;
  status: "proposed" | "testing" | "approved" | "rejected" | "promoted";
};

export type CapabilityRoute = {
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
  preferredCapability: Capability;
  fallbackCapability?: Capability;
  costClass: "free_local" | "subscription" | "paid_api";
  risk: RiskLevel;
  requiresApproval: boolean;
  maxLatencyMs?: number;
};

export type DashboardSnapshot = {
  generatedAt: string;
  project: {
    name: string;
    phase: string;
    summary: string;
  };
  services: ServiceHealth[];
  agents: AgentDefinition[];
  missions: MissionDefinition[];
  artifacts: ArtifactRecord[];
  memoryCandidates: MemoryCandidate[];
  improvementProposals: ImprovementProposal[];
  craigTasks: string[];
};
