import { Router } from "express";
import { db } from "@workspace/db";
import { tasksTable } from "@workspace/db";
import { eq, and, gte, desc, count } from "drizzle-orm";

const router = Router();

// GET /api/dashboard - demo dashboard for a logged-in user
router.get("/dashboard", async (_req, res) => {
  try {
    // In a real app, get userId from auth middleware
    // For now return demo data
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const demoUser = {
      id: "demo-user-1",
      name: "Priya Sharma",
      email: "priya@example.com",
      subscription: "monthly" as string | null,
      createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    };

    // Get recent tasks for demo session
    const recentTasks = await db
      .select()
      .from(tasksTable)
      .orderBy(desc(tasksTable.createdAt))
      .limit(10);

    const tasksThisMonth = await db
      .select({ count: count() })
      .from(tasksTable)
      .where(gte(tasksTable.createdAt, startOfMonth));

    const totalTasksResult = await db
      .select({ count: count() })
      .from(tasksTable);

    const totalTasks = totalTasksResult[0]?.count ?? 0;
    const monthTasks = tasksThisMonth[0]?.count ?? 0;

    res.json({
      user: demoUser,
      tasksThisMonth: monthTasks,
      totalTasks,
      walletBalance: 199,
      subscription: "monthly",
      recentTasks: recentTasks.map((t) => ({
        ...t,
        createdAt: t.createdAt.toISOString(),
        completedAt: t.completedAt?.toISOString() ?? null,
      })),
      moneySaved: monthTasks * 29,
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to get dashboard" });
  }
});

// GET /api/stats - public platform stats
router.get("/stats", (_req, res) => {
  res.json({
    pdfsProcessed: 52847,
    usersServed: 18430,
    toolsAvailable: 25,
    uptimePercent: 99.9,
  });
});

export default router;
