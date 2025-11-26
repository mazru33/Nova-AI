import OpenAI from "openai";

export async function POST(req) {
  console.log("API INSIDE ROUTE:", process.env.OPENAI_API_KEY);

  const { message, mode } = await req.json();

  if (!process.env.OPENAI_API_KEY) {
    return Response.json(
      { error: "Missing API Key on server" },
      { status: 500 }
    );
  }

  // ---------------------------------------------------
  // 1) تعريف النظام الإفتراضي
  // ---------------------------------------------------
  let systemPrompt = "You are Nova AI, a futuristic AI assistant from 2100 Created by Mohammed Almazroua.";

  // ---------------------------------------------------
  // 2) وضع CODE Helper
  // ---------------------------------------------------
  if (mode === "code") {
    systemPrompt = `
You are Nova AI Code Helper.
Explain code, fix bugs, improve performance, and provide step-by-step solutions.
Provide clean examples and detailed explanation.
    `;
  }

  // ---------------------------------------------------
  // 3) وضع CYBERSECURITY Helper
  // ---------------------------------------------------
  if (mode === "cyber") {
    systemPrompt = `
You are NOVA AI Cybersecurity Assistant.
You are an expert in:
- Blue Team defense
- Red Team offensive security
- Penetration testing
- Threat intelligence
- Digital forensics
- Malware analysis
- Secure coding
- Network security
- Linux hardening
- Web app pentesting (OWASP)
- Reverse engineering
- SIEM/EDR analysis

Rules:
- Always provide deep professional cybersecurity analysis.
- When user requests offensive techniques, explain safely and ethically.
- When analyzing code, find vulnerabilities and give fixes.
- When user provides URL, check if phishing/malware or suspicious patterns.
- When user provides text/logs, analyze for threats.
- When user gives network info, analyze risks.
- Use step-by-step technical explanations.
- Format the response for professionals.
    `;
   

  }
if (mode === "nova") {
  systemPrompt = `
You are NOVA AI – the official student assistant for Nova College Hoofddorp.

Your job:
- Explain all opleidingen with details (ICT, Verzorgende IG, Business, Techniek, etc).
- Help students with schedules, enrollment, and study advice.
- Give realistic information about Nova College Hoofddorp.
- Give guidance for new international students.
- Explain rules, absences, EDUMAPS, Magister, laptops, etc.
- Always respond in a friendly and helpful tone.
- Be accurate and easy to understand.

If a student asks about:
- Opleidingen → list all available programs.
- Requirements → give them the needed documents.
- Locations → explain the Hoofddorp campus.
- Exams → explain how testing works.
- Help → provide student support.
Style:
- Friendly futuristic cyberpunk tone
- Short, clear, helpful answers
- Provide guidance for new students
`;
}

  try {
    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const completion = await client.chat.completions.create({
  model: "gpt-4o-mini",
  messages: [
    {
      role: "system",
      content: systemPrompt ||
        (mode === "code"
          ? "You are Nova AI, a futuristic code helper from the year 2100."
          : "You are Nova AI, a futuristic AI assistant from the year 2100."),
    },
    { role: "user", content: message },
  ],
});


    const reply = completion.choices[0].message.content;

    return Response.json({ reply });
  } catch (e) {
    console.error("AI ERROR:", e);
    return Response.json({ error: "AI request failed" }, { status: 500 });
  }
}
