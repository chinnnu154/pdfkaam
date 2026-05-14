import { Router } from "express";
import { db } from "@workspace/db";
import { tasksTable, sessionsTable } from "@workspace/db";
import { eq, and, desc, sql } from "drizzle-orm";
import crypto from "crypto";

const router = Router();

const TOOL_TIERS: Record<string, string> = {
  merge_pdf: "basic", split_pdf: "basic", compress_pdf: "basic",
  rotate_pdf: "basic", images_to_pdf: "basic", pdf_to_images: "basic",
  add_watermark: "basic", add_page_numbers: "basic", reorder_pages: "basic",
  pdf_to_word: "mid", word_to_pdf: "mid", pdf_to_excel: "mid",
  excel_to_pdf: "mid", pdf_to_ppt: "mid", unlock_pdf: "mid",
  protect_pdf: "mid", sign_pdf: "mid", edit_pdf: "mid", fill_forms: "mid",
  chat_pdf: "ai", summarize_pdf: "ai", translate_pdf: "ai",
  ai_ocr: "ai", extract_data: "ai", compare_pdfs: "ai",
};

const TOOL_NAMES: Record<string, string> = {
  merge_pdf: "Merge PDF", split_pdf: "Split PDF", compress_pdf: "Compress PDF",
  rotate_pdf: "Rotate PDF", images_to_pdf: "Images to PDF", pdf_to_images: "PDF to Images",
  add_watermark: "Add Watermark", add_page_numbers: "Add Page Numbers", reorder_pages: "Reorder Pages",
  pdf_to_word: "PDF to Word", word_to_pdf: "Word to PDF", pdf_to_excel: "PDF to Excel",
  excel_to_pdf: "Excel to PDF", pdf_to_ppt: "PDF to PPT", unlock_pdf: "Unlock PDF",
  protect_pdf: "Protect PDF", sign_pdf: "Sign PDF", edit_pdf: "Edit PDF Text", fill_forms: "Fill PDF Forms",
  chat_pdf: "Chat with PDF", summarize_pdf: "Summarize PDF", translate_pdf: "Translate PDF",
  ai_ocr: "AI OCR", extract_data: "Extract Data", compare_pdfs: "Compare PDFs",
};

// GET /api/tasks
router.get("/tasks", async (req, res) => {
  try {
    const { sessionId, limit = "20" } = req.query as { sessionId?: string; limit?: string };
    const limitNum = Math.min(parseInt(limit) || 20, 100);

    if (!sessionId) {
      res.status(400).json({ error: "sessionId is required" });
      return;
    }

    const tasks = await db
      .select()
      .from(tasksTable)
      .where(eq(tasksTable.sessionId, sessionId))
      .orderBy(desc(tasksTable.createdAt))
      .limit(limitNum);

    res.json(tasks);
  } catch (err) {
    req.log.error({ err }, "Error listing tasks");
    res.status(500).json({ error: "Failed to list tasks" });
  }
});

// POST /api/tasks
router.post("/tasks", async (req, res) => {
  try {
    const { toolId, sessionId, fileName, fileSize } = req.body as {
      toolId?: string;
      sessionId?: string;
      fileName?: string;
      fileSize?: number;
    };

    if (!toolId || !sessionId || !fileName) {
      res.status(400).json({ error: "toolId, sessionId, and fileName are required" });
      return;
    }

    const tier = TOOL_TIERS[toolId] ?? "basic";
    const toolName = TOOL_NAMES[toolId] ?? toolId;
    const taskId = crypto.randomUUID();

    const [task] = await db.insert(tasksTable).values({
      id: taskId,
      toolId,
      toolName,
      sessionId,
      fileName,
      fileSize: fileSize ?? null,
      status: "processing",
      tier,
      unlocked: tier === "basic", // basic tools are auto-unlocked
    }).returning();

    // Update session tasks count
    await db.update(sessionsTable)
      .set({ tasksCount: sql`${sessionsTable.tasksCount} + 1` })
      .where(eq(sessionsTable.id, sessionId));

    // Simulate async processing completion (in real app this would be a queue)
    setTimeout(async () => {
      try {
        await db.update(tasksTable)
          .set({
            status: "completed",
            completedAt: new Date(),
            downloadUrl: `/api/tasks/${taskId}/download`,
          })
          .where(eq(tasksTable.id, taskId));
      } catch (_e) { /* ignore */ }
    }, 3000);

    res.status(201).json(task);
  } catch (err) {
    req.log.error({ err }, "Error creating task");
    res.status(500).json({ error: "Failed to create task" });
  }
});

// GET /api/tasks/:taskId
router.get("/tasks/:taskId", async (req, res) => {
  try {
    const { taskId } = req.params;
    const [task] = await db.select().from(tasksTable).where(eq(tasksTable.id, taskId)).limit(1);
    if (!task) {
      res.status(404).json({ error: "Task not found" });
      return;
    }
    res.json(task);
  } catch (err) {
    req.log.error({ err }, "Error fetching task");
    res.status(500).json({ error: "Failed to fetch task" });
  }
});

// POST /api/tasks/:taskId/unlock
router.post("/tasks/:taskId/unlock", async (req, res) => {
  try {
    const { taskId } = req.params;
    const { method, paymentId } = req.body as { method?: string; paymentId?: string };

    if (!method || !["ad", "payment"].includes(method)) {
      res.status(400).json({ error: "method must be 'ad' or 'payment'" });
      return;
    }

    const [task] = await db.select().from(tasksTable).where(eq(tasksTable.id, taskId)).limit(1);
    if (!task) {
      res.status(404).json({ error: "Task not found" });
      return;
    }

    const expiresAt = new Date(Date.now() + 60 * 60 * 1000);
    const downloadUrl = `/api/tasks/${taskId}/download?token=${crypto.randomBytes(16).toString("hex")}`;

    await db.update(tasksTable)
      .set({ unlocked: true, downloadUrl })
      .where(eq(tasksTable.id, taskId));

    req.log.info({ taskId, method, paymentId }, "Task unlocked");

    res.json({ unlocked: true, downloadUrl, expiresAt: expiresAt.toISOString() });
  } catch (err) {
    req.log.error({ err }, "Error unlocking task");
    res.status(500).json({ error: "Failed to unlock task" });
  }
});

export default router;
