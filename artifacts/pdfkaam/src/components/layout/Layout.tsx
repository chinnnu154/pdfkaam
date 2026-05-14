import React, { useEffect } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { SessionWarning } from "../SessionWarning";
import { useCreateSession, useCleanupSession } from "@workspace/api-client-react";
import { v4 as uuidv4 } from "uuid";

export function Layout({ children }: { children: React.ReactNode }) {
  const createSession = useCreateSession();
  const cleanupSession = useCleanupSession();
  
  useEffect(() => {
    let sessionId = localStorage.getItem("session_id");
    if (!sessionId) {
      sessionId = uuidv4();
      localStorage.setItem("session_id", sessionId);
    }
    
    // Attempt to create session
    createSession.mutate({ data: { sessionId } });

    // Cleanup on unload (using sendBeacon if available, else standard cleanup might not run reliably on unload)
    const handleBeforeUnload = () => {
      if (sessionId) {
        navigator.sendBeacon(`/api/session/${sessionId}`);
      }
    };
    
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <SessionWarning />
      <Header />
      <main className="flex-1 w-full">
        {children}
      </main>
      <Footer />
    </div>
  );
}
