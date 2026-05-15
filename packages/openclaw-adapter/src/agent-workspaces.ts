import { residentAgents, type AgentDefinition } from "@syndicate/core";

export type OpenClawWorkspacePlan = {
  agentId: string;
  workspacePath: string;
  port?: number;
  instructionFile: string;
  requiredSkills: string[];
};

export function getOpenClawWorkspacePlans(agents: AgentDefinition[] = residentAgents): OpenClawWorkspacePlan[] {
  return agents.map((agent) => ({
    agentId: agent.id,
    workspacePath: agent.workspacePath,
    port: agent.port,
    instructionFile: `${agent.workspacePath}/AGENT.md`,
    requiredSkills: agent.toolAllowlist
  }));
}
