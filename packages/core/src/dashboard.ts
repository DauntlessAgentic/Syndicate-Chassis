import { residentAgents } from "./agents";
import { missionDefinitions } from "./missions";
import { getServiceHealth } from "./services";
import type { DashboardSnapshot, ImprovementProposal, MemoryCandidate } from "./types";

const starterMemoryCandidates: MemoryCandidate[] = [
  {
    id: "memory.candidate.first-mvp",
    sourceEventIds: ["architecture.v0.5"],
    proposedText:
      "The first Syndicate Chassis MVP should be the Research / Architecture Pod because it exercises missions, agents, artifacts, memory, and improvement without risky external writes.",
    proposedScope: "collective-palace",
    confidence: 0.82,
    reason: "Directly supported by the target architecture and low-risk for local prototype work.",
    requiresHumanApproval: true
  }
];

const starterImprovementProposals: ImprovementProposal[] = [
  {
    id: "improvement.proposal.source-verification",
    missionId: "mission.architecture-review",
    runId: "run.seed",
    target: "skill.card",
    changeType: "create",
    rationale: "Research missions need a repeatable source-quality checklist before artifacts are promoted.",
    expectedBenefit: "Better factuality and clearer confidence labels.",
    risk: "low",
    status: "proposed"
  }
];

export async function getDashboardSnapshot(): Promise<DashboardSnapshot> {
  return {
    generatedAt: new Date().toISOString(),
    project: {
      name: "Syndicate Chassis",
      phase: "P0 local spine",
      summary:
        "Local-first TypeScript agent habitat scaffold with console, API, workers, event types, brokers, cards, and memory seeds."
    },
    services: await getServiceHealth(),
    agents: residentAgents,
    missions: missionDefinitions,
    artifacts: [],
    memoryCandidates: starterMemoryCandidates,
    improvementProposals: starterImprovementProposals,
    craigTasks: [
      "Choose OpenClaw isolation mode: one gateway with workspaces or separate processes per agent.",
      "Approve Codex Broker concurrency: start at 1 or allow 2 simultaneous local runs.",
      "Choose local Qwen serving path: Ollama first or a heavier queue/serving layer.",
      "Confirm whether Letta should run local-only for the first demo.",
      "Approve the first Mem-Palace promotion policy."
    ]
  };
}
