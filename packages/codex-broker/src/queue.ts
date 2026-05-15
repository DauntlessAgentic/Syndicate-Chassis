export type CodexTaskPriority = "human_blocking" | "active_mission" | "coding_patch" | "research_synthesis" | "background_reflection";

export type CodexTask = {
  id: string;
  prompt: string;
  priority: CodexTaskPriority;
  sandbox: "read-only" | "workspace-write";
  structuredOutput?: boolean;
};

const priorityScore: Record<CodexTaskPriority, number> = {
  human_blocking: 100,
  active_mission: 80,
  coding_patch: 70,
  research_synthesis: 50,
  background_reflection: 20
};

export class CodexTaskQueue {
  private readonly pending: CodexTask[] = [];

  enqueue(task: CodexTask): void {
    this.pending.push(task);
    this.pending.sort((a, b) => priorityScore[b.priority] - priorityScore[a.priority]);
  }

  next(): CodexTask | undefined {
    return this.pending.shift();
  }

  size(): number {
    return this.pending.length;
  }
}
