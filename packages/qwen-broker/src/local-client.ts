export type QwenRequest = {
  prompt: string;
  model?: string;
};

export type QwenResult = {
  status: "completed" | "unavailable";
  text: string;
};

export async function runLocalQwen(request: QwenRequest): Promise<QwenResult> {
  const url = process.env.SYNDICATE_QWEN_URL ?? "http://127.0.0.1:11434";
  try {
    const response = await fetch(`${url}/api/generate`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        model: request.model ?? "qwen2.5",
        prompt: request.prompt,
        stream: false
      })
    });

    if (!response.ok) {
      return { status: "unavailable", text: `Qwen endpoint returned ${response.status}.` };
    }

    const data = (await response.json()) as { response?: string };
    return { status: "completed", text: data.response ?? "" };
  } catch {
    return {
      status: "unavailable",
      text: "Local Qwen is not reachable. Start the qwen Docker profile or configure SYNDICATE_QWEN_URL."
    };
  }
}
