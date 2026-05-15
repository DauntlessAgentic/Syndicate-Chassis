export type CodexJsonlEvent = {
  type: string;
  message?: string;
  item?: unknown;
  raw: unknown;
};

export function normalizeCodexJsonlLine(line: string): CodexJsonlEvent | undefined {
  const trimmed = line.trim();
  if (!trimmed) return undefined;

  try {
    const raw = JSON.parse(trimmed) as Record<string, unknown>;
    return {
      type: String(raw.type ?? raw.event ?? "unknown"),
      message: typeof raw.message === "string" ? raw.message : undefined,
      item: raw.item,
      raw
    };
  } catch {
    return {
      type: "text",
      message: trimmed,
      raw: trimmed
    };
  }
}

export function normalizeCodexJsonl(output: string): CodexJsonlEvent[] {
  return output
    .split("\n")
    .map((line) => normalizeCodexJsonlLine(line))
    .filter((event): event is CodexJsonlEvent => Boolean(event));
}
