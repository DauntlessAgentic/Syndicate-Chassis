import { spawn } from "node:child_process";
import { normalizeCodexJsonl, type CodexJsonlEvent } from "./jsonl-normalizer";
import type { CodexTask } from "./queue";

export type CodexRunResult = {
  taskId: string;
  mode: "dry-run" | "exec";
  status: "completed" | "failed" | "blocked";
  events: CodexJsonlEvent[];
  output: string;
  error?: string;
};

export async function runCodexTask(task: CodexTask): Promise<CodexRunResult> {
  if (process.env.SYNDICATE_ALLOW_CODEX_EXEC !== "1") {
    return {
      taskId: task.id,
      mode: "dry-run",
      status: "blocked",
      events: [],
      output:
        "Codex execution is disabled. Set SYNDICATE_ALLOW_CODEX_EXEC=1 only when a human intentionally allows local Codex CLI runs."
    };
  }

  return new Promise((resolve) => {
    const args = ["exec", "--json", "--sandbox", task.sandbox, task.prompt];
    const child = spawn("codex", args, {
      stdio: ["ignore", "pipe", "pipe"],
      env: process.env
    });

    let stdout = "";
    let stderr = "";

    child.stdout.on("data", (chunk: Buffer) => {
      stdout += chunk.toString("utf8");
    });

    child.stderr.on("data", (chunk: Buffer) => {
      stderr += chunk.toString("utf8");
    });

    child.on("error", (error) => {
      resolve({
        taskId: task.id,
        mode: "exec",
        status: "failed",
        events: [],
        output: stdout,
        error: error.message
      });
    });

    child.on("close", (code) => {
      resolve({
        taskId: task.id,
        mode: "exec",
        status: code === 0 ? "completed" : "failed",
        events: normalizeCodexJsonl(stdout),
        output: stdout,
        error: stderr || undefined
      });
    });
  });
}
