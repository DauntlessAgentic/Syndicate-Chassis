import Fastify from "fastify";
import cors from "@fastify/cors";
import { runCodexTask } from "@syndicate/codex-broker";
import { getDashboardSnapshot } from "@syndicate/core";
import { buildResearchArchitecturePod } from "@syndicate/mastra-runtime";
import { createEvent, createNatsPublisher, subjects } from "@syndicate/nats";

const port = Number(process.env.SYNDICATE_API_PORT ?? "4000");
const host = process.env.SYNDICATE_API_HOST ?? "127.0.0.1";

export function buildApi() {
  const app = Fastify({
    logger: {
      level: process.env.LOG_LEVEL ?? "info"
    }
  });

  void app.register(cors, {
    origin: true
  });

  app.get("/health", async () => ({
    ok: true,
    service: "syndicate-api",
    timestamp: new Date().toISOString()
  }));

  app.get("/snapshot", async () => getDashboardSnapshot());

  app.get("/missions/research-architecture-pod", async () => ({
    missionId: "mission.architecture-review",
    steps: buildResearchArchitecturePod("mission.architecture-review")
  }));

  app.post("/events/test", async () => {
    const publisher = await createNatsPublisher();
    const event = createEvent({
      eventType: "mission.test.created",
      source: { component: "core" },
      payload: {
        message: "Test event from Syndicate Core API"
      }
    });

    await publisher.publish(subjects.missionCreated("mission.test"), event);
    await publisher.close();

    return {
      publisher: publisher.status,
      event
    };
  });

  app.post("/codex/dry-run", async () => {
    const result = await runCodexTask({
      id: `codex.task.${Date.now()}`,
      prompt: "Summarize the Syndicate Chassis target architecture in plain English.",
      priority: "research_synthesis",
      sandbox: "read-only",
      structuredOutput: false
    });

    return result;
  });

  return app;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const app = buildApi();
  await app.listen({ port, host });
}
