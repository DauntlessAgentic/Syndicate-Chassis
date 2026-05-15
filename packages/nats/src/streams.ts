export const streamDefinitions = [
  {
    name: "SYNDICATE_EVENTS",
    subjects: [
      "agent.*.*",
      "team.*.*",
      "mission.*.*",
      "signal.*.*",
      "artifact.*.*",
      "memory.*.*",
      "codex.*.*",
      "openclaw.*.*",
      "improvement.*.*"
    ],
    maxAge: "30d"
  },
  {
    name: "SYNDICATE_AUDIT",
    subjects: ["tool.*.*", "approval.*.*", "security.*.*"],
    maxAge: "180d"
  },
  {
    name: "SYNDICATE_DLQ",
    subjects: ["deadletter.>"],
    maxAge: "30d"
  }
] as const;
