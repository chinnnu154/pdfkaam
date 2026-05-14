import { Router } from "express";

const router = Router();

const OPENROUTER_BASE = "https://openrouter.ai/api/v1/chat/completions";
const MODEL = "qwen/qwen3-235b-a22b:free";

async function callOpenRouter(
  systemPrompt: string,
  userMessage: string,
): Promise<string> {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    throw new Error("OPENROUTER_API_KEY is not configured");
  }

  const response = await fetch(OPENROUTER_BASE, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "HTTP-Referer": process.env.APP_URL ?? "https://pdfkaam.replit.app",
      "X-Title": "PDFKaam",
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userMessage },
      ],
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`OpenRouter error ${response.status}: ${err}`);
  }

  const data = (await response.json()) as {
    choices: { message: { content: string } }[];
  };
  return data.choices[0]?.message?.content ?? "";
}

// POST /api/ai/summarize
router.post("/ai/summarize", async (req, res) => {
  try {
    const { text } = req.body as { text?: string };
    if (!text || text.trim().length === 0) {
      res.status(400).json({ error: "text is required" });
      return;
    }

    const system = `You are a professional document summarizer. Summarize the PDF content provided.
Format your response as:

## Summary
[2-3 sentence overview]

## Key Points
• [point 1]
• [point 2]
• [point 3]
(up to 10 key points)

## Important Details
[any numbers, dates, names, or figures worth noting]

Be concise, accurate, and helpful.`;

    const summary = await callOpenRouter(
      system,
      `Summarize this document:\n\n${text.slice(0, 15000)}`,
    );

    req.log.info({ chars: text.length }, "Summarize completed");
    res.json({ summary });
  } catch (err) {
    req.log.error({ err }, "AI summarize error");
    const msg = err instanceof Error ? err.message : "Failed to summarize";
    res.status(500).json({ error: msg });
  }
});

// POST /api/ai/chat
router.post("/ai/chat", async (req, res) => {
  try {
    const { text, question } = req.body as {
      text?: string;
      question?: string;
    };
    if (!text || !question) {
      res.status(400).json({ error: "text and question are required" });
      return;
    }

    const system = `You are a helpful assistant. Answer questions based ONLY on the provided document content.
If the answer is not in the document, say "I could not find this information in the document."
Be helpful, accurate, and concise. Format your answer clearly.`;

    const answer = await callOpenRouter(
      system,
      `Document:\n\n${text.slice(0, 12000)}\n\nQuestion: ${question}`,
    );

    req.log.info("Chat completed");
    res.json({ answer });
  } catch (err) {
    req.log.error({ err }, "AI chat error");
    const msg = err instanceof Error ? err.message : "Failed to answer question";
    res.status(500).json({ error: msg });
  }
});

// POST /api/ai/translate
router.post("/ai/translate", async (req, res) => {
  try {
    const { text, targetLanguage } = req.body as {
      text?: string;
      targetLanguage?: string;
    };
    if (!text || !targetLanguage) {
      res.status(400).json({ error: "text and targetLanguage are required" });
      return;
    }

    const system = `You are a professional translator. Translate the provided text to ${targetLanguage}.
Maintain all formatting, structure, and meaning. Only return the translated text, no explanations.`;

    const translation = await callOpenRouter(
      system,
      text.slice(0, 12000),
    );

    req.log.info({ targetLanguage }, "Translation completed");
    res.json({ translation });
  } catch (err) {
    req.log.error({ err }, "AI translate error");
    const msg = err instanceof Error ? err.message : "Failed to translate";
    res.status(500).json({ error: msg });
  }
});

// POST /api/ai/ocr  (basic — real OCR would need Tesseract or cloud Vision API)
router.post("/ai/ocr", async (req, res) => {
  try {
    const { text } = req.body as { text?: string };
    if (!text) {
      res.status(400).json({ error: "text is required" });
      return;
    }

    const system = `You are an OCR post-processor. The user has extracted raw text from a scanned PDF.
Clean up the text: fix spacing, merge broken words, remove noise characters, and correct obvious OCR errors.
Return only the cleaned text, preserving paragraph structure.`;

    const cleaned = await callOpenRouter(
      system,
      `Clean up this OCR-extracted text:\n\n${text.slice(0, 12000)}`,
    );

    res.json({ text: cleaned });
  } catch (err) {
    req.log.error({ err }, "AI OCR error");
    const msg = err instanceof Error ? err.message : "Failed to process OCR";
    res.status(500).json({ error: msg });
  }
});

export default router;
