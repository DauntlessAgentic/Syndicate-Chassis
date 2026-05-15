export const subjects = {
  agentHeartbeat: (agentId: string) => `agent.${agentId}.heartbeat`,
  agentStatus: (agentId: string) => `agent.${agentId}.status`,
  agentInbox: (agentId: string) => `agent.${agentId}.inbox`,
  missionCreated: (missionId: string) => `mission.${missionId}.created`,
  missionTask: (missionId: string) => `mission.${missionId}.task`,
  missionResult: (missionId: string) => `mission.${missionId}.result`,
  artifactCreated: (artifactId: string) => `artifact.${artifactId}.created`,
  memoryCandidate: (scope: string) => `memory.${scope}.candidate`,
  codexTaskQueued: "codex.task.queued",
  codexTaskCompleted: "codex.task.completed",
  openclawRequest: (agentId: string) => `openclaw.${agentId}.request`,
  openclawResponse: (agentId: string) => `openclaw.${agentId}.response`,
  improvementCreated: "improvement.proposal.created"
} as const;

export type SubjectFactory = typeof subjects;
