import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import type { MemoryCandidate } from "@syndicate/core";

export function memoryCandidateToMarkdown(candidate: MemoryCandidate): string {
  return `---
id: ${candidate.id}
type: mem-palace-proposal
scope: ${candidate.proposedScope}
status: proposed
confidence: ${candidate.confidence}
requires_human_approval: ${candidate.requiresHumanApproval}
---

# ${candidate.id}

${candidate.proposedText}

## Reason

${candidate.reason}

## Source Events

${candidate.sourceEventIds.map((id) => `- ${id}`).join("\n")}
`;
}

export async function writeMemoryProposal(path: string, candidate: MemoryCandidate): Promise<void> {
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, memoryCandidateToMarkdown(candidate), "utf8");
}
