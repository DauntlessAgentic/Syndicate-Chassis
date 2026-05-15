import { createEvent, subjects, type EventPublisher } from "@syndicate/nats";

export type OpenClawBridgeRequest = {
  agentId: string;
  missionId: string;
  runId: string;
  task: string;
};

export async function publishOpenClawRequest(publisher: EventPublisher, request: OpenClawBridgeRequest): Promise<void> {
  await publisher.publish(
    subjects.openclawRequest(request.agentId),
    createEvent({
      eventType: "openclaw.request.created",
      source: { component: "core", agentId: request.agentId },
      mission: {
        missionId: request.missionId,
        runId: request.runId
      },
      payload: request,
      risk: "medium"
    })
  );
}
