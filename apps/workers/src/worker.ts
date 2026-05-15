import { residentAgents } from "@syndicate/core";
import { buildResearchArchitecturePod } from "@syndicate/mastra-runtime";
import { createEvent, createNatsPublisher, subjects } from "@syndicate/nats";
import { getOpenClawWorkspacePlans } from "@syndicate/openclaw-adapter";

const publisher = await createNatsPublisher();
const heartbeat = createEvent({
  eventType: "worker.heartbeat",
  source: { component: "core" },
  visibility: "system",
  payload: {
    worker: "syndicate-workers",
    agents: residentAgents.length,
    workspacePlans: getOpenClawWorkspacePlans().length,
    researchPodSteps: buildResearchArchitecturePod("mission.architecture-review").length
  }
});

await publisher.publish(subjects.missionResult("mission.system"), heartbeat);
await publisher.close();

console.log(JSON.stringify({ ok: true, publisher: publisher.status, eventId: heartbeat.eventId }, null, 2));
