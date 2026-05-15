import type { AgentDefinition } from "@syndicate/core";

export type OpenClawInstanceMode = "shared-gateway" | "dedicated-process" | "undecided";

export type OpenClawInstancePlan = {
  mode: OpenClawInstanceMode;
  reason: string;
  agents: Array<{
    agentId: string;
    workspacePath: string;
    port?: number;
  }>;
};

export function planOpenClawInstances(agents: AgentDefinition[], mode: OpenClawInstanceMode = "undecided"): OpenClawInstancePlan {
  return {
    mode,
    reason:
      mode === "undecided"
        ? "Craig still needs to choose whether one OpenClaw gateway can isolate workspaces cleanly enough."
        : "Instance mode selected by configuration.",
    agents: agents.map((agent) => ({
      agentId: agent.id,
      workspacePath: agent.workspacePath,
      port: agent.port
    }))
  };
}
