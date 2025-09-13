import "dotenv/config";
import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import OpenAI from "openai";

const app = express();
// In production, set specific domains: cors({ origin: ["https://your-site.webflow.io", "https://www.yourdomain.com"] })
app.use(cors());
app.use(bodyParser.json());

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const SYSTEM_PROMPT = `You are a concise, friendly assistant for our website.
If unsure, ask a short follow-up. Keep replies under 120 words.`;

app.get("/", (_req, res) => res.send("OK"));

app.post("/chat", async (req, res) => {
  const userMsg = String(req.body.message ?? "");
  try {
    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.4,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: userMsg }
      ]
    });
    const reply = completion.choices?.[0]?.message?.content ?? "Sorry, I’m not sure.";
    res.json({ reply });
  } catch (err) {
    console.error("OpenAI error:", err?.response?.data || err.message || err);
    res.status(500).json({ reply: "Error contacting AI service." });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Chatbot API listening on http://localhost:${port}`));
