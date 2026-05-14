import { pgTable, text, timestamp, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const tasksTable = pgTable("tasks", {
  id: text("id").primaryKey(),
  toolId: text("tool_id").notNull(),
  toolName: text("tool_name").notNull(),
  sessionId: text("session_id").notNull(),
  userId: text("user_id"),
  fileName: text("file_name").notNull(),
  fileSize: integer("file_size"),
  status: text("status").notNull().default("pending"), // pending | processing | completed | failed
  tier: text("tier").notNull().default("basic"), // basic | mid | ai
  unlocked: boolean("unlocked").notNull().default(false),
  downloadUrl: text("download_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  completedAt: timestamp("completed_at"),
});

export const insertTaskSchema = createInsertSchema(tasksTable).omit({ createdAt: true, completedAt: true });
export type InsertTask = z.infer<typeof insertTaskSchema>;
export type Task = typeof tasksTable.$inferSelect;
