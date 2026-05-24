import express from "express";
import OpenAI from "openai";

const app = express();
app.use(express.json());

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.get("/", (req, res) => {
  res.send("Roblox NPC AI backend is running.");
});

app.post("/ask-npc", async (req, res) => {
  const { npcName, playerName, message, personality } = req.body;

  try {
    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            personality ||
            "Tu es un NPC dans un jeu Roblox chill. Tu es calme, doux, amical. Tu réponds en 1 ou 2 phrases maximum. Tu ne parles jamais de combat, d'armes ou de violence."
        },
        {
          role: "user",
          content: `${playerName} parle au NPC ${npcName}. Message: ${message}`
        }
      ]
    });

    res.json({
      reply: response.choices[0].message.content
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      reply: "Hmm... j'ai perdu le fil. Reviens me voir dans un instant."
    });
  }
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`NPC backend running on port ${port}`);
});