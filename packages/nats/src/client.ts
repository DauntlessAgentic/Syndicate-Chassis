import { connect, type NatsConnection } from "nats";
import type { SyndicateEvent } from "./event-envelope";

export type EventPublisher = {
  status: "connected" | "memory";
  publish: (subject: string, event: SyndicateEvent) => Promise<void>;
  close: () => Promise<void>;
};

export async function createNatsPublisher(url = process.env.SYNDICATE_NATS_URL ?? "nats://127.0.0.1:4222"): Promise<EventPublisher> {
  if (!url) {
    return createMemoryPublisher();
  }

  try {
    const connection = await connect({ servers: url, timeout: 500 });
    return createConnectedPublisher(connection);
  } catch {
    return createMemoryPublisher();
  }
}

function createConnectedPublisher(connection: NatsConnection): EventPublisher {
  return {
    status: "connected",
    async publish(subject, event) {
      connection.publish(subject, new TextEncoder().encode(JSON.stringify(event)));
    },
    async close() {
      await connection.drain();
    }
  };
}

function createMemoryPublisher(): EventPublisher {
  const events: { subject: string; event: SyndicateEvent }[] = [];
  return {
    status: "memory",
    async publish(subject, event) {
      events.push({ subject, event });
    },
    async close() {
      events.length = 0;
    }
  };
}
