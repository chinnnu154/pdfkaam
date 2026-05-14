// Session and daily usage tracking for PDFKaam

const SESSION_KEY = "session_id";
const DAILY_USAGE_KEY = "pdfkaam_daily_usage";
const HAS_PROCESSED_KEY = "has_processed_files";

// ─── Session ID ──────────────────────────────────────────────────────────────

export function getSessionId(): string {
  if (typeof window === "undefined") return "";
  let id = localStorage.getItem(SESSION_KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(SESSION_KEY, id);
  }
  return id;
}

// ─── File processing flags ───────────────────────────────────────────────────

export function markFileProcessed() {
  localStorage.setItem(HAS_PROCESSED_KEY, "true");
}

export function hasProcessedFiles(): boolean {
  return localStorage.getItem(HAS_PROCESSED_KEY) === "true";
}

export function clearProcessedFlag() {
  localStorage.removeItem(HAS_PROCESSED_KEY);
}

// ─── Daily usage tracking ────────────────────────────────────────────────────

interface DailyUsage {
  date: string;
  tasks: number;
}

export function getDailyUsage(): DailyUsage {
  const today = new Date().toDateString();
  const stored = localStorage.getItem(DAILY_USAGE_KEY);

  if (!stored) {
    return { date: today, tasks: 0 };
  }

  const usage: DailyUsage = JSON.parse(stored);
  if (usage.date !== today) {
    // New day — reset
    const fresh: DailyUsage = { date: today, tasks: 0 };
    localStorage.setItem(DAILY_USAGE_KEY, JSON.stringify(fresh));
    return fresh;
  }
  return usage;
}

export function incrementDailyUsage() {
  const usage = getDailyUsage();
  usage.tasks += 1;
  localStorage.setItem(DAILY_USAGE_KEY, JSON.stringify(usage));
  markFileProcessed();
}

export function getDailyTaskCount(): number {
  return getDailyUsage().tasks;
}

// ─── Session cleanup (sendBeacon) ────────────────────────────────────────────

export function cleanupSession() {
  const sessionId = localStorage.getItem(SESSION_KEY);
  if (!sessionId) return;

  // Use JSON Blob so Express's json() middleware parses it correctly
  const blob = new Blob([JSON.stringify({ sessionId })], {
    type: "application/json",
  });
  navigator.sendBeacon("/api/session/cleanup", blob);
}

// ─── Analytics event helpers ─────────────────────────────────────────────────

type GTagFn = (cmd: string, event: string, params?: Record<string, unknown>) => void;

function gtag(...args: unknown[]) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: unknown[]; gtag?: GTagFn };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push(args);
}

export function trackEvent(
  event: "tool_used" | "ad_watched" | "payment_made" | "subscription_started",
  params?: Record<string, unknown>,
) {
  gtag("event", event, params);
}
