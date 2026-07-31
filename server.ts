import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const DEFAULT_PORT = Number(process.env.PORT) || 3000;
const FALLBACK_PORT = 3001;

app.use(express.json({ limit: "20mb" }));

let aiClient: GoogleGenAI | null = null;
function getGenAI() {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) throw new Error("GEMINI_API_KEY environment variable is missing.");
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.post("/api/analyze-design", async (req, res) => {
  try {
    const { imageBase64, mimeType, title } = req.body;
    const ai = getGenAI();

    const parts: any[] = [];
    if (imageBase64) {
      parts.push({
        inlineData: {
          mimeType: mimeType || "image/png",
          data: imageBase64.replace(/^data:image\/\w+;base64,/, ""),
        },
      });
    }

    parts.push({
      text: `Analyze this design screenshot "${title || 'Design'}" for a professional design inspiration library.
Extract aesthetic terms and creative generation recipes. Return JSON with this structure:
{
  "category": "Suggested category e.g. Print-Tech Paper, Dither Mono, Vast Quiet Cinematic, Data-As-Texture, Classical Remix, Glitched Antiquity, Illustrated Storybook, or Reference Styles",
  "vibe": "Short 2-4 word aesthetic descriptor e.g. warm editorial x print DNA",
  "aestheticDescription": "2-3 sentence visual analysis of layout, composition, color palette, typography, and mood.",
  "vocabulary": ["array of 5-8 specific design terms, e.g. halftone CMYK dot texture, pale sage ground, mono coordinate labels"],
  "imagePrompt": "A detailed text prompt suitable for image generators (Midjourney/FLUX/Stable Diffusion) to recreate this exact aesthetic style.",
  "brief": "A structured creative brief recipe explaining subject substitution, styling constraints, color palette, and layout guidelines."
}`,
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: { parts },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            category: { type: Type.STRING },
            vibe: { type: Type.STRING },
            aestheticDescription: { type: Type.STRING },
            vocabulary: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            imagePrompt: { type: Type.STRING },
            brief: { type: Type.STRING },
          },
          required: ["category", "vibe", "aestheticDescription", "vocabulary", "imagePrompt", "brief"],
        },
      },
    });

    if (!response.text) {
      return res.status(500).json({ error: "No response text received from Gemini." });
    }

    const data = JSON.parse(response.text);
    return res.json({ success: true, data });
  } catch (err: any) {
    console.error("AI analysis error:", err);
    return res.status(500).json({ error: err.message || "Failed to analyze design image" });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  const listenOnPort = (port: number) => {
    const server = app.listen(port, "0.0.0.0", () => {
      console.log(`Server running on http://0.0.0.0:${port}`);
    });

    server.on("error", (error: NodeJS.ErrnoException) => {
      if (error.code === "EADDRINUSE" && port === DEFAULT_PORT) {
        console.warn(`Port ${DEFAULT_PORT} is unavailable, retrying on ${FALLBACK_PORT}`);
        listenOnPort(FALLBACK_PORT);
        return;
      }

      console.error("Failed to start server:", error);
      process.exit(1);
    });
  };

  listenOnPort(DEFAULT_PORT);
}

startServer();
