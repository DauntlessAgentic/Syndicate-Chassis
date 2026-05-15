import type { RiskLevel } from "@syndicate/core";

export type ToolRiskClass = {
  risk: RiskLevel;
  examples: string[];
  defaultBehavior: "allow" | "log" | "approval" | "block";
};

export const toolRiskClasses: ToolRiskClass[] = [
  {
    risk: "low",
    examples: ["read file", "search memory", "summarize artifact"],
    defaultBehavior: "allow"
  },
  {
    risk: "medium",
    examples: ["web search", "fetch URL", "create local draft"],
    defaultBehavior: "log"
  },
  {
    risk: "high",
    examples: ["write file", "modify repo", "update external system"],
    defaultBehavior: "approval"
  },
  {
    risk: "critical",
    examples: ["delete data", "spend money", "send external message", "expose secrets"],
    defaultBehavior: "block"
  }
];

export function requiresApproval(risk: RiskLevel): boolean {
  return risk === "high" || risk === "critical";
}
