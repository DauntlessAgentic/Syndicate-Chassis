import { z } from "zod";

export const syndicateEventSchema = z.object({
  eventId: z.string(),
  eventType: z.string(),
  version: z.literal("0.5"),
  timestamp: z.string(),
  source: z.object({
    component: z.enum(["core", "openclaw", "codex", "mastra", "letta", "tool", "qwen"]),
    agentId: z.string().optional(),
    instanceId: z.string().optional()
  }),
  mission: z
    .object({
      missionId: z.string(),
      runId: z.string(),
      taskId: z.string().optional()
    })
    .optional(),
  causality: z.object({
    traceId: z.string(),
    parentEventId: z.string().optional(),
    correlationId: z.string().optional()
  }),
  visibility: z.enum(["operator", "team", "agent-private", "system"]),
  risk: z.enum(["low", "medium", "high", "critical"]),
  payload: z.unknown()
});

export type SyndicateEvent<T = unknown> = Omit<z.infer<typeof syndicateEventSchema>, "payload"> & {
  payload: T;
};

export function createEvent<T>(input: {
  eventType: string;
  source: SyndicateEvent<T>["source"];
  payload: T;
  mission?: SyndicateEvent<T>["mission"];
  visibility?: SyndicateEvent<T>["visibility"];
  risk?: SyndicateEvent<T>["risk"];
  traceId?: string;
  parentEventId?: string;
  correlationId?: string;
}): SyndicateEvent<T> {
  const eventId = `${input.eventType}.${Date.now()}.${Math.random().toString(36).slice(2, 8)}`;
  return {
    eventId,
    eventType: input.eventType,
    version: "0.5",
    timestamp: new Date().toISOString(),
    source: input.source,
    mission: input.mission,
    causality: {
      traceId: input.traceId ?? eventId,
      parentEventId: input.parentEventId,
      correlationId: input.correlationId
    },
    visibility: input.visibility ?? "team",
    risk: input.risk ?? "low",
    payload: input.payload
  };
}

export function parseEvent(value: unknown): SyndicateEvent {
  return syndicateEventSchema.parse(value) as SyndicateEvent;
}
