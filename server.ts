import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Safe lazy initialization of the Gemini API Client as per system guidelines
  let aiClient: GoogleGenAI | null = null;
  function getGeminiClient(): GoogleGenAI | null {
    if (!aiClient) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (apiKey) {
        aiClient = new GoogleGenAI({
          apiKey,
          httpOptions: {
            headers: {
              'User-Agent': 'aistudio-build',
            }
          }
        });
      }
    }
    return aiClient;
  }

  // --- API ROUTES ---

  // 1. Tactical Intelligence Analysis (Interactions with Gemini)
  app.post("/api/tactical-ai", async (req, res) => {
    const { prompt, context } = req.body;
    const client = getGeminiClient();

    if (!client) {
      // Atmospheric fallback when no API key is specified (preserving offline tactical feel)
      return res.json({
        text: `[TACTICAL TERMINAL CORE] Decrypted local cache summary: Intercepted sector signal active. Threat levels in sector 7-G are elevated. Combat recommendations:\n• EQUIP: kinetic ammunition or heavy-duty arc armaments.\n• ENGAGE: zero-latency neural sensors calibrated to 142.5Hz.\n• TACTIC: asymmetric flank maneuvers advised to breach cyber armor.`
      });
    }

    try {
      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `You are the STRIKE.FORCE tactical combat AI interface, a severe, gritty, highly militaristic advisor operating in a dystopian cyber-warfare environment. Speak with high tactical intelligence, using terminology like 'signal interference', 'armor depletion', 'neural latency', or 'cyber-scrambling'.
        
        Context of current systems: ${context || 'STRIKE.FORCE master console'}
        User Query: ${prompt}
        
        Provide a response that is strictly under 100 words in length. Focus on concrete tactical parameters and cyberwar guidelines. Keep it Atmospheric and badass. Formulate suggestions in 2-3 precise bullet points.`
      });
      res.json({ text: response.text || "No response generated from mainframe." });
    } catch (error: any) {
      console.error("Gemini Error:", error);
      res.json({ text: `[CORE REDIRECT ERROR] Signal scrambled. Tactical backup suggestions:\n• Reset primary node frequency.\n• Fortify sub-sector perimeter.\n• Offline neural connection and log feedback.` });
    }
  });

  // 2. Interactive signal decryption puzzle pathway
  app.post("/api/decrypt-signal", async (req, res) => {
    const { level } = req.body;
    const client = getGeminiClient();

    if (!client) {
      // Atmospheric local decryption fallback
      return res.json({
        decrypted: true,
        text: `[SECURE TERMINAL LOCAL DECRYPTION - SIGNAL ACCURACY ${level}%]\n\n[DETECTED NODE]: SQUAD_RAIDER_NODE_7G\n[THREAT PROFILE]: SPECTRE class heavy automated sentinel guard armed with plasma beam configurations.\n[TACTICAL REPORT]: Internal structure vulnerabilities verified in liquid coolant vents. Aim standard kinetic armor-piercing ammunition at the rear battery packs. Decrypt security log for deeper archives.`
      });
    }

    try {
      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `Generate a short atmospheric and cinematic tactical military signal decryption sitrep.
        The user has calibrated sensors to ${level}% accuracy.
        Include standard realistic computer output syntax like [OUTPOST_NODE_7G] or [DECRYPTED_LOG] at the top, followed by a 2-3 sentence alarming update on a rogue cybernetic squad deployment, sub-surface mainframe breach, or orbital laser target lock.
        Make it sound gritty, elite, and high-consequence (max 70 words total).`
      });
      res.json({ decrypted: true, text: response.text || "Decryption stream empty." });
    } catch (err) {
      res.json({ decrypted: true, text: `[CORE SYSTEM] Localized sector disruption. SQUAD sentinel detected. Decrypted vulnerability: coolant exhausts running at 280% capacity. Kinetic weapons suggested.` });
    }
  });

  // Server static folder for build files or host Vite in development mode
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`STRIKE.FORCE Backend listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
