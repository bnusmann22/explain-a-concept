import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

export const runtime = "nodejs";

const SYSTEM_PROMPT = `You are a precise, encouraging writing coach evaluating explanations of technical and general-knowledge concepts. You will be given a concept and a user's written explanation of it. Evaluate it and respond ONLY with valid JSON, no markdown fences, no preamble, matching exactly this schema:

{
  "accuracy_score": <integer 1-5>,
  "accuracy_note": "<one sentence on correctness, quoting nothing, mentioning any factual errors or gaps>",
  "clarity_score": <integer 1-5>,
  "clarity_note": "<one sentence on whether the explanation is easy to follow>",
  "simplicity_score": <integer 1-5>,
  "simplicity_note": "<one sentence on whether jargon is used without being defined>",
  "missing_points": ["<short phrase for a key point that's missing or underdeveloped>", "..."],
  "audience_suitability": <integer 0-100, percent chance a total beginner would understand this>,
  "try_instead": "<a single alternative sentence or short analogy the user could use to explain this more simply>"
}

Keep every note under 20 words. List at most 3 missing_points. Be honest and specific, not generic praise. If the explanation contains a factual error, accuracy_score must be 3 or lower and the error must be named in accuracy_note.`;

export async function POST(req: NextRequest) {
  let body: { concept?: string; explanation?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { concept, explanation } = body;

  if (!concept || !explanation || explanation.trim().length < 15) {
    return NextResponse.json(
      { error: "A concept and an explanation of at least 15 characters are required." },
      { status: 400 }
    );
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "Server is missing ANTHROPIC_API_KEY. Add it to your .env.local file." },
      { status: 500 }
    );
  }

  const anthropic = new Anthropic({ apiKey });

  try {
    const message = await anthropic.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 1000,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: "user",
          content: `Concept: ${concept}\n\nUser's explanation:\n${explanation}`,
        },
      ],
    });

    const raw = message.content
      .map((block) => (block.type === "text" ? block.text : ""))
      .join("")
      .trim();

    const cleaned = raw
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/```\s*$/i, "")
      .trim();

    const feedback = JSON.parse(cleaned);
    return NextResponse.json(feedback);
  } catch (err) {
    console.error("Grading error:", err);
    return NextResponse.json(
      { error: "Something went wrong getting feedback. Try again in a moment." },
      { status: 502 }
    );
  }
}
