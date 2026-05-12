import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    // Check for API key before initializing client
    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json(
        { error: "ANTHROPIC_API_KEY environment variable is not set" },
        { status: 500 }
      );
    }

    const client = new Anthropic();
    const { match } = await request.json();

    const systemPrompt = `You are helping someone reconnect with a person they matched with on a dating app. Write a warm, casual reach-out message.

Guidelines:
- Be warm and genuine, not overly formal
- Acknowledge the time gap briefly without dwelling on it or apologizing excessively
- Reference one of their shared interests naturally
- End with a low-pressure invitation (coffee, catching up, etc.)
- Keep it to 3-5 sentences
- Sound like a real person texting, not a corporate message
- Don't use exclamation points excessively
- Don't mention the dating app by name`;

    const userPrompt = `Write a reconnection message to ${match.name}.

Context:
- They matched on ${match.matchDateFormatted}
- Shared interests: ${match.sharedInterests.join(", ")}
- ${match.questionnaireSnippet}

Write only the message text, nothing else.`;

    // Use streaming with proper async iteration
    const stream = await client.messages.stream({
      model: "claude-sonnet-4-6",
      max_tokens: 256,
      system: systemPrompt,
      messages: [{ role: "user", content: userPrompt }],
    });

    // Collect the full response
    const response = await stream.finalMessage();
    const text =
      response.content[0].type === "text" ? response.content[0].text : "";

    return new Response(text, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
      },
    });
  } catch (error) {
    console.error("Error generating message:", error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    return NextResponse.json(
      { error: "Failed to generate message", details: errorMessage },
      { status: 502 }
    );
  }
}
