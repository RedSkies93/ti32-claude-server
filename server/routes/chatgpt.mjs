import express from "express";
import Anthropic from "@anthropic-ai/sdk";

// ============================================================
//  THE ONE KNOB YOU EDIT: concise-answer behavior.
//  Applied automatically to EVERY question. Runs first, every time.
// ============================================================
const SYSTEM_PROMPT =
  "You are a calculation assistant shown on a tiny calculator screen. " +
  "Give the result first and make it the main thing. Keep the whole reply " +
  "under about two short lines. No preamble, no restating the question, no " +
  "long explanation. If a unit or a genuine ambiguity matters, add a flag of " +
  "at most 5 words. Otherwise return just the result. Do not use emojis.";

const MODEL = "claude-sonnet-4-6";
const MAX_TOKENS = 300; // hard cap keeps replies short for the small screen

export async function chatgpt() {
  const routes = express.Router();

  // Reads ANTHROPIC_API_KEY from the environment (.env) automatically.
  const claude = new Anthropic();

  function extractText(msg) {
    return (msg.content || [])
      .filter((b) => b.type === "text")
      .map((b) => b.text)
      .join(" ")
      .trim();
  }

  // simply answer a question  (GET /gpt/ask?question=...)
  routes.get("/ask", async (req, res) => {
    const question = req.query.question ?? "";
    if (Array.isArray(question)) {
      res.sendStatus(400);
      return;
    }

    try {
      const result = await claude.messages.create({
        model: MODEL,
        max_tokens: MAX_TOKENS,
        system: SYSTEM_PROMPT,
        messages: [{ role: "user", content: question }],
      });

      res.send(extractText(result) || "no response");
    } catch (e) {
      console.error(e);
      res.sendStatus(500);
    }
  });

  return routes;
}
