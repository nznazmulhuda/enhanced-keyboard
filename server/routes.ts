import type { Express } from "express";
import type { Server } from "http";
import { api } from "@shared/routes";
import { z } from "zod";
import OpenAI from "openai";

// Replit's AI integration sets AI_INTEGRATIONS_OPENAI_API_KEY for us automatically
// when using the blueprint.
const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY || process.env.OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.post(api.ai.translate.path, async (req, res) => {
    try {
      const { text, targetLanguage } = api.ai.translate.input.parse(req.body);
      
      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          { role: "system", content: `You are a translator. Translate the following text to ${targetLanguage}. Return only the translated text.` },
          { role: "user", content: text }
        ],
      });

      const result = response.choices[0].message.content || text;
      res.json({ result });
    } catch (error) {
      console.error('Translation error:', error);
      res.status(500).json({ message: "Failed to translate" });
    }
  });

  app.post(api.ai.enhance.path, async (req, res) => {
    try {
      const { text, tone } = api.ai.enhance.input.parse(req.body);
      
      const prompts = {
        professional: "Rewrite this text to be more professional and formal.",
        friendly: "Rewrite this text to be more friendly and casual.",
        concise: "Rewrite this text to be more concise and to the point.",
      };

      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          { role: "system", content: prompts[tone] + " Return only the rewritten text." },
          { role: "user", content: text }
        ],
      });

      const result = response.choices[0].message.content || text;
      res.json({ result });
    } catch (error) {
      console.error('Enhancement error:', error);
      res.status(500).json({ message: "Failed to enhance text" });
    }
  });

  return httpServer;
}
