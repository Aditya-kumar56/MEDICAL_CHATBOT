import { GEMINI_API_KEY, GEMINI_URL } from "../config/gemini.js";
import SYSTEM_PROMPT from "../prompts/systemPrompt.js";

// Small helper that just waits for a given number of milliseconds
function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// `history` ek array hai: [{ from: "user"/"bot", text: "..." }, ...]
export default async function getMedicalAssistantReply(history) {
  const contents = history.map((message) => ({
    role: message.from === "bot" ? "model" : "user",
    parts: [{ text: message.text }],
  }));

  const maxAttempts = 3;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const response = await fetch(`${GEMINI_URL}?key=${GEMINI_API_KEY}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents,
        systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
      }),
    });

    // Gemini abhi busy hai (503) — thoda wait karke dobara try karo
    if (response.status === 503 && attempt < maxAttempts) {
      console.log(`Gemini busy, retrying... (attempt ${attempt})`);
      await wait(1500 * attempt); // 1.5s, phir 3s wait
      continue;
    }

    if (!response.ok) {
      const errorBody = await response.text();
      throw new Error(`Gemini API error (${response.status}): ${errorBody}`);
    }

    const data = await response.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!reply) {
      throw new Error("Gemini API returned an empty response.");
    }

    return reply.trim();
  }

  throw new Error("Gemini API is currently overloaded. Please try again shortly.");
}