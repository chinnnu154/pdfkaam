import { useState, useRef, useEffect } from "react";
import { Send, Loader2, Bot, User } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { useToast } from "../../hooks/use-toast";
import { UploadZone } from "../UploadZone";
import { DownloadModal } from "../DownloadModal";
import { extractTextFromPDF } from "../../lib/pdf-extract";
import type { TaskTier } from "@workspace/api-client-react";

interface Message {
  role: "user" | "ai";
  content: string;
}

export function ChatPDF({ toolTier }: { toolTier: TaskTier }) {
  const [file, setFile] = useState<File | null>(null);
  const [extractedText, setExtractedText] = useState("");
  const [status, setStatus] = useState<"idle" | "extracting" | "ready">("idle");
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const handleUpload = async (uploadedFile: File) => {
    setFile(uploadedFile);
    setStatus("extracting");
    try {
      const text = await extractTextFromPDF(uploadedFile);
      setExtractedText(text);
      setStatus("ready");
      setMessages([{ role: "ai", content: "PDF loaded — ask me anything about it!" }]);
    } catch (e) {
      toast({ variant: "destructive", title: "Error", description: "Failed to read PDF." });
      setFile(null);
      setStatus("idle");
    }
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    
    if (!hasInteracted) {
      setHasInteracted(true);
      setShowModal(true);
      return;
    }

    const userMessage = input;
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setIsLoading(true);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: extractedText, question: userMessage }),
      });
      if (!res.ok) throw new Error("Chat failed");
      const data = await res.json();
      setMessages((prev) => [...prev, { role: "ai", content: data.answer || "I couldn't process that." }]);
      localStorage.setItem("has_processed_files", "true");
    } catch (error) {
      toast({ variant: "destructive", title: "Error", description: "Failed to get an answer." });
      setMessages((prev) => [...prev, { role: "ai", content: "Sorry, an error occurred." }]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!file) {
    return <UploadZone onUpload={handleUpload} isProcessing={status === "extracting"} />;
  }

  return (
    <div className="max-w-3xl mx-auto h-[600px] flex flex-col bg-card border rounded-xl overflow-hidden shadow-sm">
      <div className="p-4 border-b bg-muted/30 flex items-center justify-between">
        <h3 className="font-semibold flex items-center gap-2">
          <Bot className="w-5 h-5 text-primary" /> Chat with PDF
        </h3>
        <span className="text-xs text-muted-foreground truncate max-w-[200px]">{file.name}</span>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4" ref={scrollRef}>
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[80%] rounded-2xl p-4 flex gap-3 ${
              m.role === "user" 
                ? "bg-primary text-primary-foreground rounded-br-sm" 
                : "bg-muted rounded-bl-sm"
            }`}>
              {m.role === "ai" && <Bot className="w-5 h-5 mt-0.5 opacity-70" />}
              <div className="text-sm leading-relaxed whitespace-pre-wrap">{m.content}</div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-muted rounded-2xl rounded-bl-sm p-4 flex items-center gap-2">
              <Bot className="w-5 h-5 opacity-70" />
              <Loader2 className="w-4 h-4 animate-spin" />
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-background border-t">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex gap-2"
        >
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a question about this document..."
            className="flex-1"
            disabled={isLoading}
            data-testid="chat-input"
          />
          <Button type="submit" disabled={!input.trim() || isLoading} data-testid="chat-send-btn">
            <Send className="w-4 h-4" />
          </Button>
        </form>
      </div>

      <DownloadModal
        isOpen={showModal}
        tier={toolTier}
        onClose={() => setShowModal(false)}
        onDownload={() => {
          setShowModal(false);
          // Auto-send the message after viewing modal
          if (input) handleSend();
        }}
        onPay={() => {
          setShowModal(false);
          if (input) handleSend();
        }}
      />
    </div>
  );
}
