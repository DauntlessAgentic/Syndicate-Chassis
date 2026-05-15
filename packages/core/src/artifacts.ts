import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import type { ArtifactRecord } from "./types";

export function makeArtifactRecord(input: {
  missionId: string;
  runId: string;
  title: string;
  type?: string;
  path: string;
}): ArtifactRecord {
  return {
    id: `artifact.${input.runId}`,
    missionId: input.missionId,
    runId: input.runId,
    type: input.type ?? "markdown",
    title: input.title,
    path: input.path,
    status: "draft",
    createdAt: new Date().toISOString()
  };
}

export async function writeMarkdownArtifact(path: string, markdown: string): Promise<void> {
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, markdown, "utf8");
}
