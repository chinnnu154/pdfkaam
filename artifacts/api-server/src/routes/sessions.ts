import { Router } from "express";
import { db } from "@workspace/db";
import { sessionsTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

// POST /api/session - create or retrieve session
router.post("/session", async (req, res) => {
  try {
    const { sessionId } = req.body as { sessionId?: string };

    if (!sessionId || typeof sessionId !== "string") {
      res.status(400).json({ error: "sessionId is required" });
      return;
    }

    const existing = await db.select().from(sessionsTable).where(eq(sessionsTable.id, sessionId)).limit(1);
    if (existing.length > 0) {
      res.json(existing[0]);
      return;
    }

    const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour
    const [session] = await db.insert(sessionsTable).values({
      id: sessionId,
      expiresAt,
      tasksCount: 0,
    }).returning();

    res.json(session);
  } catch (err) {
    req.log.error({ err }, "Error creating session");
    res.status(500).json({ error: "Failed to create session" });
  }
});

// DELETE /api/session/:sessionId - cleanup session
router.delete("/session/:sessionId", async (req, res) => {
  try {
    const { sessionId } = req.params;
    await db.delete(sessionsTable).where(eq(sessionsTable.id, sessionId));
    res.json({ success: true, message: "Session cleaned up" });
  } catch (err) {
    req.log.error({ err }, "Error cleaning up session");
    res.status(500).json({ error: "Failed to clean up session" });
  }
});

export default router;
