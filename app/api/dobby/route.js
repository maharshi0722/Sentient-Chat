
export async function POST(req) {
  try {
    const { message } = await req.json();

    // Polite, professional prompt
    const prompt = `
You are Dobby, a highly intelligent and courteous AI assistant.
Regardless of what the user writes, respond in a polite, professional, and respectful tone.
Never use profanity, slang, or offensive language.
Explain clearly and thoughtfully.

User message:
${message}
`;

    const response = await fetch("https://api.fireworks.ai/inference/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer fw_3ZaVJH3usNen6h3NgGhiauL6`,
      },
      body: JSON.stringify({
        model: "accounts/sentientfoundation/models/dobby-unhinged-llama-3-3-70b-new",
        max_tokens: 1024,
        temperature: 0.3,
        top_p: 1,
        messages: [{ role: "user", content: prompt }],
      }),
    });

    if (!response.ok) throw new Error("Fireworks API request failed");

    const data = await response.json();
    const reply = data?.choices?.[0]?.message?.content || "I'm sorry, I don't have a response at the moment.";

    return new Response(JSON.stringify({ reply }), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("🔥 Dobby API error:", err);
    return new Response(JSON.stringify({ error: "Dobby encountered an error. Please try again later." }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}

