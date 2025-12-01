import { NextRequest, NextResponse } from "next/server";
import { getAIResponse } from "@/lib/Client";

export async function POST(req: NextRequest) {
  try {
    const { input } = await req.json();
    if (!input) {
      return NextResponse.json({ error: "Input required" }, { status: 400 });
    }

    const aiData = await getAIResponse(input);
    return NextResponse.json(aiData);
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json({ error: "Failed to get AI response" }, { status: 500 });
  }
}