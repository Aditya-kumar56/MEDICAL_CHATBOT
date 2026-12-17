import getMedicalAssistantReply from "../services/medicalAssistant.js";

export async function handleChatMessage(req, res) {
  try {
    const { history } = req.body;

    if (!Array.isArray(history) || history.length === 0) {
      return res.status(400).json({ error: "history must be a non-empty array." });
    }

    const reply = await getMedicalAssistantReply(history);
    res.json({ reply });
  } catch (error) {
    console.error("Chat error:", error.message);

    // Gemini busy hai (503) — server crash nahi hoga, bas ek normal chat reply bhej do
    if (error.message.includes("503")) {
      return res.json({
        reply: "I'm getting a lot of requests right now 🙏 Please wait a few seconds and send your message again.",
      });
    }

    res.status(500).json({ error: "Something went wrong while getting a response." });
  }
}