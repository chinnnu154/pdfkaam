import { Router } from "express";
import { db } from "@workspace/db";
import { sessionsTable, tasksTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

// POST /api/session — create or retrieve session
router.post("/session", async (req, res) => {
  try {
    const { sessionId } = req.body as { sessionId?: string };

    if (!sessionId || typeof sessionId !== "string") {
      res.status(400).json({ error: "sessionId is required" });
      return;
    }

    const existing = await db
      .select()
      .from(sessionsTable)
      .where(eq(sessionsTable.id, sessionId))
      .limit(1);

    if (existing.length > 0) {
      res.json(existing[0]);
      return;
    }

    const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour
    const [session] = await db
      .insert(sessionsTable)
      .values({ id: sessionId, expiresAt, tasksCount: 0 })
      .returning();

    res.json(session);
  } catch (err) {
    req.log.error({ err }, "Error creating session");
    res.status(500).json({ error: "Failed to create session" });
  }
});

// POST /api/session/cleanup — delete all session data (called via sendBeacon on page unload)
// Must be declared before /:sessionId to avoid route ambiguity
router.post("/session/cleanup", async (req, res) => {
  try {
    // sendBeacon sends the body as text/plain, so we handle both cases
    let sessionId: string | undefined;
    if (typeof req.body === "string") {
      try {
        sessionId = (JSON.parse(req.body) as { sessionId?: string }).sessionId;
      } catch {
        sessionId = undefined;
      }
    } else {
      sessionId = (req.body as { sessionId?: string }).sessionId;
    }

    if (!sessionId || typeof sessionId !== "string") {
      res.status(400).json({ error: "sessionId is required" });
      return;
    }

    // Delete all tasks belonging to this session
    await db.delete(tasksTable).where(eq(tasksTable.sessionId, sessionId));

    // Delete the session record itself
    await db.delete(sessionsTable).where(eq(sessionsTable.id, sessionId));

    // NOTE: If Supabase storage is configured, also delete the folder:
    //   await supabase.storage.from('pdf-files').remove([`${sessionId}/`])
    //
    // NOTE: For resilience against browser crashes / disconnects, add a pg_cron
    // job in your database that runs every hour:
    //   DELETE FROM sessions WHERE expires_at < NOW();
    //   DELETE FROM tasks WHERE session_id NOT IN (SELECT id FROM sessions);
    // This catches any sessions not cleaned up via beforeunload.

    req.log.info({ sessionId }, "Session cleaned up");
    res.json({ success: true });
  } catch (err) {
    req.log.error({ err }, "Error cleaning up session");
    res.status(500).json({ error: "Failed to clean up session" });
  }
});

// DELETE /api/session/:sessionId — explicit session delete (used by API clients)
router.delete("/session/:sessionId", async (req, res) => {
  try {
    const { sessionId } = req.params;
    await db.delete(tasksTable).where(eq(tasksTable.sessionId, sessionId));
    await db.delete(sessionsTable).where(eq(sessionsTable.id, sessionId));
    res.json({ success: true, message: "Session cleaned up" });
  } catch (err) {
    req.log.error({ err }, "Error cleaning up session");
    res.status(500).json({ error: "Failed to clean up session" });
  }
});

export default router;
