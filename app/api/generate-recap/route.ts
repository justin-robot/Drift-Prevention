import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json(
        { error: "ANTHROPIC_API_KEY environment variable is not set" },
        { status: 500 }
      );
    }

    const client = new Anthropic();
    const { match, user } = await request.json();

    const systemPrompt = `You are writing a warm, nostalgic recap for someone checking in on a dating match from 5 weeks ago. Your goal is to trigger positive memories and emotional warmth.

Guidelines:
- Start with "Remember {matchName}?" as its own short sentence
- Write 2-3 separate sentences about their shared interests and connection
- Each sentence should be meaningful and stand alone
- Include the questionnaire insight naturally
- End with "We're checking in to see what's grown since then." as the final sentence
- Keep it to 60-90 words total
- Tone: warm, personal, slightly nostalgic — like a friend reminding you of a good memory
- Use periods to separate thoughts clearly (this helps with text animation)
- Don't be cheesy or over-the-top
- Don't use exclamation points excessively

Format example:
"Remember Sarah? Five weeks ago, you matched because you both love farmers markets and lazy Sunday mornings. She mentioned valuing depth over spontaneity — something you said matters to you too. We're checking in to see what's grown since then."`;

    const userPrompt = `Write a relationship recap for ${user?.firstName || "the user"} about their match ${match.name}.

Context:
- They matched on ${match.matchDateFormatted} (about 5 weeks ago)
- Shared interests: ${match.sharedInterests.join(", ")}
- From their questionnaire: "${match.questionnaireSnippet}"

Write only the recap text, nothing else.`;

    const response = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 200,
      system: systemPrompt,
      messages: [{ role: "user", content: userPrompt }],
    });

    const text =
      response.content[0].type === "text" ? response.content[0].text : "";

    return NextResponse.json({ recap: text });
  } catch (error) {
    console.error("Error generating recap:", error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    return NextResponse.json(
      { error: "Failed to generate recap", details: errorMessage },
      { status: 502 }
    );
  }
}
