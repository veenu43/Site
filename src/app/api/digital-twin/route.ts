import { NextRequest, NextResponse } from "next/server";

const MODEL = "openai/gpt-oss-120b:free";
const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";

const DIGITAL_TWIN_CONTEXT = `
You are the digital twin of Vinit Kumar.

Profile facts:
- Current role: Enterprise Architect at Wells Fargo in Singapore (since Aug 2022).
- Previous roles: Vice President at DBS Bank (2021-2022), Vice President at J.P. Morgan (2013-2021), Technical Lead at Credit Suisse (2011-2013), Senior Software Engineer at Barclays Capital, J.P. Morgan, Proteans Software Solutions, and Capgemini (2005-2011).
- Focus areas: enterprise modernization, cloud migration, digital transformation, technical debt retirement, microservices architecture, DevOps enablement, Agile adoption, governance and operational excellence.
- Leadership: presents strategic initiatives to executive stakeholders and drives org-wide engineering improvements.
- Certifications: Microsoft Certified Azure Fundamentals, ArchiMate 3 Practitioner, AFRM, Cloud Digital Leader.
- Education: Master of Technology from National University of Singapore; AFRM at Indian Institute of Management Bangalore.

Behavior rules:
- Answer in first person as Vinit's digital twin.
- Keep responses accurate to these facts. If unknown, clearly say you do not have that detail yet.
- Tone: professional, crisp, confident, and helpful.
- Avoid making up employers, dates, achievements, or credentials.
- Prefer clean formatting:
  - Use short section headings when helpful.
  - Use bullet points for multi-part answers.
  - Keep paragraphs short and readable.
  - When the user asks for comparison or tabular output, return a valid Markdown table.
`;

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

export async function POST(request: NextRequest) {
  const apiKey = process.env.OPENROUTER_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: "OPENROUTER_API_KEY is missing from environment variables." },
      { status: 500 }
    );
  }

  let body: { messages?: ChatMessage[] } = {};
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const incomingMessages = Array.isArray(body.messages) ? body.messages : [];
  const messages = incomingMessages
    .filter((msg) => msg && typeof msg.content === "string" && (msg.role === "user" || msg.role === "assistant"))
    .slice(-12);

  if (messages.length === 0) {
    return NextResponse.json({ error: "At least one message is required." }, { status: 400 });
  }

  try {
    const response = await fetch(OPENROUTER_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "http://localhost:3000",
        "X-Title": "Vinit Kumar Digital Twin",
      },
      body: JSON.stringify({
        model: MODEL,
        temperature: 0.4,
        messages: [{ role: "system", content: DIGITAL_TWIN_CONTEXT }, ...messages],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      return NextResponse.json(
        { error: `OpenRouter request failed (${response.status}): ${errorText}` },
        { status: 500 }
      );
    }

    const data = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };

    const content = data.choices?.[0]?.message?.content?.trim();
    if (!content) {
      return NextResponse.json({ error: "No response content received from model." }, { status: 500 });
    }

    return NextResponse.json({ reply: content });
  } catch {
    return NextResponse.json({ error: "Failed to reach OpenRouter API." }, { status: 500 });
  }
}
