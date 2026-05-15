import { Socket } from "node:net";
import type { ServiceHealth } from "./types";

type TcpTarget = {
  id: string;
  name: string;
  host: string;
  port: number;
  url?: string;
};

const defaultTcpTargets: TcpTarget[] = [
  {
    id: "postgres",
    name: "Postgres + pgvector",
    host: process.env.SYNDICATE_POSTGRES_HOST ?? "127.0.0.1",
    port: Number(process.env.SYNDICATE_POSTGRES_PORT ?? "5432")
  },
  {
    id: "nats",
    name: "NATS + JetStream",
    host: "127.0.0.1",
    port: 4222,
    url: process.env.SYNDICATE_NATS_URL ?? "nats://127.0.0.1:4222"
  },
  {
    id: "letta",
    name: "Letta",
    host: "127.0.0.1",
    port: 8283,
    url: process.env.SYNDICATE_LETTA_URL ?? "http://127.0.0.1:8283"
  },
  {
    id: "qwen",
    name: "Ollama / Qwen",
    host: "127.0.0.1",
    port: 11434,
    url: process.env.SYNDICATE_QWEN_URL ?? "http://127.0.0.1:11434"
  }
];

export async function checkTcpService(target: TcpTarget, timeoutMs = 350): Promise<ServiceHealth> {
  return new Promise((resolve) => {
    const socket = new Socket();
    const done = (status: ServiceHealth["status"], detail: string) => {
      socket.destroy();
      resolve({
        id: target.id,
        name: target.name,
        status,
        detail,
        url: target.url
      });
    };

    socket.setTimeout(timeoutMs);
    socket.once("connect", () => done("healthy", `Port ${target.port} is reachable.`));
    socket.once("timeout", () => done("offline", `Port ${target.port} timed out.`));
    socket.once("error", () => done("offline", `Port ${target.port} is not reachable.`));
    socket.connect(target.port, target.host);
  });
}

export async function getServiceHealth(): Promise<ServiceHealth[]> {
  const appServices = await Promise.all([
    checkTcpService({
      id: "console",
      name: "Next.js console",
      host: "127.0.0.1",
      port: 3000,
      url: "http://127.0.0.1:3000"
    }),
    checkTcpService({
      id: "api",
      name: "Syndicate Core API",
      host: "127.0.0.1",
      port: Number(process.env.SYNDICATE_API_PORT ?? "4000"),
      url: process.env.SYNDICATE_API_URL ?? "http://127.0.0.1:4000"
    })
  ]);
  const coreServices = await Promise.all(defaultTcpTargets.map((target) => checkTcpService(target)));

  return [
    ...appServices,
    ...coreServices,
    {
      id: "codex-broker",
      name: "Codex Broker",
      status: process.env.SYNDICATE_ALLOW_CODEX_EXEC === "1" ? "degraded" : "not-configured",
      detail:
        process.env.SYNDICATE_ALLOW_CODEX_EXEC === "1"
          ? "Codex exec is allowed by environment, but no live task has been run in this health check."
          : "Dry-run mode. Set SYNDICATE_ALLOW_CODEX_EXEC=1 only when local Codex execution is intended."
    },
    {
      id: "openclaw",
      name: "OpenClaw bridge",
      status: "not-configured",
      detail: "Workspace cards exist; live OpenClaw gateway binding is a Craig setup task."
    }
  ];
}
