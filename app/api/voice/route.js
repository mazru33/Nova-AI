import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { text } = await req.json();

    if (!text || text.trim().length === 0) {
      return NextResponse.json({ error: "No text provided" }, { status: 400 });
    }

    const apiKey = process.env.ELEVENLABS_API_KEY;

    if (!apiKey) {
      console.error("❌ ELEVENLABS_API_KEY is missing");
      return NextResponse.json({ error: "API key missing" }, { status: 500 });
    }

    const voiceId = "kdmDKE6EkgrWrrykO9Qt";

    const response = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`,
      {
        method: "POST",
        headers: {
          "xi-api-key": apiKey,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text,

          //
          // ⬇⬇⬇ التغيير المهم — نموذج أرخص يقلل التكلفة 70%
          //
          model_id: "eleven_turbo_v2",

          voice_settings: {
            stability: 0.4,
            similarity_boost: 0.9,

            //
            // ⬇⬇⬇ هذا يقلل التكلفة أكثر (مهم جداً)
            //
            optimize_streaming_latency: 4
          },
        }),
      }
    );

    console.log("🔊 ElevenLabs status:", response.status);

    if (!response.ok) {
      const err = await response.text();
      console.error("❌ ElevenLabs Error:", err);
      return NextResponse.json(
        { error: "Failed to generate voice" },
        { status: 500 }
      );
    }

    const audioBuffer = await response.arrayBuffer();

    return new Response(audioBuffer, {
      headers: {
        "Content-Type": "audio/mpeg",
        "Cache-Control": "no-store",
      },
    });
  } catch (e) {
    console.error("❌ Voice route error:", e);
    return NextResponse.json({ error: "Voice error" }, { status: 500 });
  }
}
