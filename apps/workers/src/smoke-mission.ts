import { fileURLToPath } from "node:url";
import { join } from "node:path";
import { makeArtifactRecord, writeMarkdownArtifact } from "@syndicate/core";
import { buildResearchArchitecturePod } from "@syndicate/mastra-runtime";
import { decideMemoryPromotion } from "@syndicate/memory-broker";
import { createEvent, createNatsPublisher, subjects } from "@syndicate/nats";

const missionId = "mission.architecture-review";
const runId = `run.${new Date().toISOString().replace(/[:.]/g, "-")}`;
const steps = buildResearchArchitecturePod(missionId);
const repoRoot = fileURLToPath(new URL("../../..", import.meta.url));

const artifactPath = join(repoRoot, "artifacts/tmp/latest-architecture-pod-smoke.md");
const artifact = makeArtifactRecord({
  missionId,
  runId,
  title: "Research / Architecture Pod Smoke Run",
  path: artifactPath
});

const memoryCandidate = {
  id: `memory.candidate.${runId}`,
  sourceEventIds: [runId],
  proposedText:
    "A useful first autonomous smoke test is a no-external-write Research / Architecture Pod run that produces a Markdown artifact and memory proposal.",
  proposedScope: "collective-palace" as const,
  confidence: 0.78,
  reason: "It proves mission planning, artifact writing, memory gating, and event publishing without needing live Codex/OpenClaw/Letta.",
  requiresHumanApproval: true
};

await writeMarkdownArtifact(
  artifactPath,
  `# Research / Architecture Pod Smoke Run

Run: ${runId}

## Mission

${missionId}

## Steps

${steps.map((step) => `- ${step.id}: ${step.agentId} via ${step.route.preferredCapability}`).join("\n")}

## Artifact

This smoke run proves the local TypeScript workflow can compose the first mission, write an artifact, gate a memory proposal, and publish an event when NATS is available.

## Memory Decision

${JSON.stringify(decideMemoryPromotion(memoryCandidate), null, 2)}
`
);

const publisher = await createNatsPublisher();
const event = createEvent({
  eventType: "mission.smoke.completed",
  source: { component: "core" },
  mission: { missionId, runId },
  visibility: "operator",
  risk: "low",
  payload: {
    artifact,
    steps,
    memoryDecision: decideMemoryPromotion(memoryCandidate)
  }
});

await publisher.publish(subjects.missionResult(missionId), event);
await publisher.close();

console.log(
  JSON.stringify(
    {
      ok: true,
      runId,
      artifactPath,
      publisher: publisher.status,
      steps: steps.length
    },
    null,
    2
  )
);
