import type { MemoryCandidate } from "@syndicate/core";

export type MemoryPromotionDecision = {
  candidateId: string;
  action: "discard" | "keep-private" | "propose-team" | "propose-palace" | "propose-canon";
  requiresHumanApproval: boolean;
  reason: string;
};

export function decideMemoryPromotion(candidate: MemoryCandidate): MemoryPromotionDecision {
  if (candidate.confidence < 0.45 || candidate.proposedScope === "discard") {
    return {
      candidateId: candidate.id,
      action: "discard",
      requiresHumanApproval: false,
      reason: "Confidence is too low for durable memory."
    };
  }

  if (candidate.proposedScope === "agent-private") {
    return {
      candidateId: candidate.id,
      action: "keep-private",
      requiresHumanApproval: false,
      reason: "Useful but scoped to one agent."
    };
  }

  if (candidate.proposedScope === "canon") {
    return {
      candidateId: candidate.id,
      action: "propose-canon",
      requiresHumanApproval: true,
      reason: "Canon changes require Craig approval."
    };
  }

  if (candidate.proposedScope === "collective-palace") {
    return {
      candidateId: candidate.id,
      action: "propose-palace",
      requiresHumanApproval: true,
      reason: "Collective memory should be reviewed before promotion."
    };
  }

  return {
    candidateId: candidate.id,
    action: "propose-team",
    requiresHumanApproval: candidate.requiresHumanApproval,
    reason: "Team-scoped memory can be proposed with review metadata."
  };
}
