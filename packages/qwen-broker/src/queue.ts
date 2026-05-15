import { runLocalQwen, type QwenRequest, type QwenResult } from "./local-client";

export class QwenTaskQueue {
  private running = false;
  private readonly pending: QwenRequest[] = [];

  enqueue(request: QwenRequest): void {
    this.pending.push(request);
  }

  async drain(): Promise<QwenResult[]> {
    if (this.running) return [];
    this.running = true;
    const results: QwenResult[] = [];

    try {
      while (this.pending.length > 0) {
        const task = this.pending.shift();
        if (task) {
          results.push(await runLocalQwen(task));
        }
      }
      return results;
    } finally {
      this.running = false;
    }
  }
}
