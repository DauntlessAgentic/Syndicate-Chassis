import { routeTask, type CapabilityRoute } from "@syndicate/core";

export type ResearchPodStep = {
  id: string;
  agentId: string;
  route: CapabilityRoute;
  task: string;
};

export function buildResearchArchitecturePod(missionId: string): ResearchPodStep[] {
  return [
    {
      id: "task.source-pack",
      agentId: "openclaw.researcher",
      route: routeTask(`${missionId}.source-pack`, "research"),
      task: "Create an evidence pack from the target architecture and current repo state."
    },
    {
      id: "task.critique",
      agentId: "openclaw.critic",
      route: routeTask(`${missionId}.critique`, "critique"),
      task: "Find weak spots, missing proof, and risky assumptions."
    },
    {
      id: "task.artifact",
      agentId: "openclaw.editor",
      route: routeTask(`${missionId}.artifact`, "artifact"),
      task: "Assemble the reviewed output into a Markdown artifact."
    },
    {
      id: "task.memory",
      agentId: "openclaw.memory-keeper",
      route: routeTask(`${missionId}.memory`, "memory"),
      task: "Propose scoped memory candidates without promoting them silently."
    },
    {
      id: "task.improvement",
      agentId: "openclaw.skillsmith",
      route: routeTask(`${missionId}.improvement`, "reflection"),
      task: "Propose one skill or card improvement based on run evidence."
    }
  ];
}
