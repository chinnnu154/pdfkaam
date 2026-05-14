import { useEffect } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { SessionWarning } from "../SessionWarning";
import { useCreateSession } from "@workspace/api-client-react";
import { v4 as uuidv4 } from "uuid";

export function Layout({ children }: { children: React.ReactNode }) {
  const createSession = useCreateSession();

  useEffect(() => {
    // Ensure anonymous session exists
    let sessionId = localStorage.getItem("session_id");
    if (!sessionId) {
      sessionId = uuidv4();
      localStorage.setItem("session_id", sessionId);
    }

    createSession.mutate({ data: { sessionId } });

    // Show browser exit warning only when the user has processed files
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      const hasProcessedFiles = localStorage.getItem("has_processed_files");
      if (hasProcessedFiles === "true") {
        e.preventDefault();
        e.returnValue =
          "Your processed files will be deleted if you leave. Sign up free to save them!";
        return e.returnValue;
      }
    };

    // Send session cleanup via sendBeacon on page unload so it fires even if the
    // tab is closed abruptly. Wrap as a JSON Blob so Express's json() middleware
    // can parse it (sendBeacon defaults to text/plain which Express ignores).
    const handleUnload = () => {
      const sid = localStorage.getItem("session_id");
      if (sid) {
        const blob = new Blob(
          [JSON.stringify({ sessionId: sid })],
          { type: "application/json" },
        );
        navigator.sendBeacon("/api/session/cleanup", blob);
      }
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    window.addEventListener("unload", handleUnload);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
      window.removeEventListener("unload", handleUnload);
    };
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <SessionWarning />
      <Header />
      <main className="flex-1 w-full">{children}</main>
      <Footer />
    </div>
  );
}
