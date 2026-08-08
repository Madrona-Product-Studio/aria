import { anthropic } from "@ai-sdk/anthropic";
import {
  streamText,
  createUIMessageStreamResponse,
  convertToModelMessages,
  type UIMessage,
} from "ai";
import { SYSTEM_PROMPT } from "@/lib/system-prompt";
import { isRateLimited } from "@/lib/rate-limit";
import { isSameOrigin } from "@/lib/same-origin";

export const maxDuration = 30;

// Caps on what a single request may cost us: conversation length is bounded
// client-side by normal use, so oversized payloads are abuse, not users.
const MAX_MESSAGES = 40;
const MAX_TOTAL_CHARS = 32_000;

function totalChars(messages: UIMessage[]): number {
  let total = 0;
  for (const m of messages) {
    for (const part of m.parts ?? []) {
      if (part.type === "text") total += part.text.length;
    }
  }
  return total;
}

export async function POST(req: Request) {
  try {
    // Aria is a parked proof of concept. This LLM endpoint costs money on every
    // call, so only the app's own frontend (same-origin) may reach it; bots and
    // direct curls hitting the public URL are rejected before any model spend.
    if (!isSameOrigin(req)) {
      return new Response(JSON.stringify({ error: "Forbidden." }), {
        status: 403,
        headers: { "Content-Type": "application/json" },
      });
    }

    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
    if (isRateLimited(ip)) {
      return new Response(
        JSON.stringify({
          error: "You're sending messages a little fast. Give it a minute and try again.",
        }),
        { status: 429, headers: { "Content-Type": "application/json" } }
      );
    }

    const { messages } = (await req.json()) as { messages: UIMessage[] };
    if (
      !Array.isArray(messages) ||
      messages.length === 0 ||
      messages.length > MAX_MESSAGES ||
      totalChars(messages) > MAX_TOTAL_CHARS
    ) {
      return new Response(JSON.stringify({ error: "Invalid request." }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const modelMessages = await convertToModelMessages(messages);

    return createUIMessageStreamResponse({
      stream: streamText({
        model: anthropic("claude-sonnet-4-6"),
        system: SYSTEM_PROMPT,
        messages: modelMessages,
      }).toUIMessageStream(),
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return new Response(
      JSON.stringify({ error: "Something went wrong. Please try again." }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
