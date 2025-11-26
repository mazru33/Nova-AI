import 'dotenv/config';
import OpenAI from "openai";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

async function test() {
  console.log("API KEY:", process.env.OPENAI_API_KEY);

  const completion = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: "Hello" }],
  });

  console.log(completion.choices[0].message);
}

test();
