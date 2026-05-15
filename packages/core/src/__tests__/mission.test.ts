import { describe, expect, it } from "vitest";
import { residentAgents } from "../agents";
import { missionDefinitions, routeTask } from "../missions";

describe("starter architecture", () => {
  it("keeps the research pod anchored to the target agent lineup", () => {
    expect(residentAgents.map((agent) => agent.role)).toEqual([
      "concierge",
      "researcher",
      "critic",
      "editor",
      "coder",
      "memory-keeper",
      "skillsmith"
    ]);
  });

  it("routes high-quality research to Codex with OpenClaw fallback", () => {
    expect(routeTask("task.research", "research")).toMatchObject({
      preferredCapability: "codex",
      fallbackCapability: "openclaw",
      requiresApproval: false
    });
  });

  it("keeps memory promotion gated", () => {
    expect(routeTask("task.memory", "memory")).toMatchObject({
      preferredCapability: "letta",
      requiresApproval: true
    });
  });

  it("defines the first MVP mission", () => {
    expect(missionDefinitions[0]?.id).toBe("mission.architecture-review");
  });
});
