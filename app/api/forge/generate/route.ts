import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

export async function POST(req: NextRequest) {
  const { intent, answers } = await req.json();
  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

  const prompt = `Based on this AI agent description, generate a character profile. Return ONLY valid JSON, no markdown.

Intent: ${intent}
Day-to-day: ${answers?.[0] || "general tasks"}
Tools needed: ${answers?.[1] || "various tools"}
Communication style: ${answers?.[2] || "professional"}
Team context: ${answers?.[3] || "independent"}

Return this exact JSON structure:
{
  "name": "[FirstName LastName]",
  "title": "[Professional Job Title]",
  "backstory": "[2 sentence backstory about background and specialty]",
  "class": "[one of: Analyst, Creator, Operator, Researcher, Builder, Advisor]",
  "stats": { "speed": 7, "depth": 8, "creativity": 6, "precision": 9, "autonomy": 7 },
  "sprite": { "hair": "dark_brown", "outfit": "suit", "outfit_color": "#6366f1" }
}`;

  const response = await client.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 500,
    messages: [{ role: "user", content: prompt }],
  });

  const text = (response.content[0] as { text: string }).text;
  const character = JSON.parse(text);
  return NextResponse.json(character);
}
