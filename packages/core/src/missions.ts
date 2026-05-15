import type { CapabilityRoute, MissionDefinition } from "./types";

export const missionDefinitions: MissionDefinition[] = [
  {
    id: "mission.architecture-review",
    name: "Architecture Review",
    objective:
      "Review and improve the Syndicate Chassis architecture using Researcher, Critic, Editor, Memory Keeper, and Skillsmith roles.",
    status: "draft",
    teamId: "team.research-pod",
    artifactType: "architecture-memo",
    successCriteria: [
      "Identifies gaps",
      "Provides ranked recommendations",
      "Includes tradeoffs",
      "Produces actionable next steps",
      "Proposes memory and skill improvements without silently applying them"
    ],
    defaultCapabilities: ["codex", "openclaw", "letta", "mastra"]
  }
];

export function routeTask(taskId: string, taskType: CapabilityRoute["taskType"]): CapabilityRoute {
  switch (taskType) {
    case "research":
    case "critique":
    case "synthesis":
    case "artifact":
      return {
        taskId,
        taskType,
        preferredCapability: "codex",
        fallbackCapability: "openclaw",
        costClass: "subscription",
        risk: "medium",
        requiresApproval: false
      };
    case "coding":
      return {
        taskId,
        taskType,
        preferredCapability: "codex",
        fallbackCapability: "human",
        costClass: "subscription",
        risk: "high",
        requiresApproval: false
      };
    case "memory":
      return {
        taskId,
        taskType,
        preferredCapability: "letta",
        fallbackCapability: "qwen",
        costClass: "free_local",
        risk: "medium",
        requiresApproval: true
      };
    case "tool_action":
      return {
        taskId,
        taskType,
        preferredCapability: "mcp",
        fallbackCapability: "human",
        costClass: "free_local",
        risk: "high",
        requiresApproval: true
      };
    case "routing":
    case "reflection":
      return {
        taskId,
        taskType,
        preferredCapability: "qwen",
        fallbackCapability: "codex",
        costClass: "free_local",
        risk: "low",
        requiresApproval: false
      };
  }
}
