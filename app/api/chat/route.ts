import { NextRequest, NextResponse } from "next/server";

const N8N_WEBHOOK_URL = "http://localhost:5678/webhook/48034cc2-de38-438d-9fdd-ba2233188437";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const response = await fetch(N8N_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: "Failed to reach chatbot" }, { status: 500 });
  }
}