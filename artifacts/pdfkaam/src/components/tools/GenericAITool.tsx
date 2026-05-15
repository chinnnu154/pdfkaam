import { useState } from "react";
import { UploadZone } from "../UploadZone";
import { DownloadModal } from "../DownloadModal";
import { useCreateTask } from "@workspace/api-client-react";
import type { TaskTier } from "@workspace/api-client-react";
import { useToast } from "../../hooks/use-toast";
import { extractTextFromPDF } from "../../lib/pdf-extract";
import { triggerDownload } from "../../lib/pdf-utils";
import { Sparkles } from "lucide-react";

const AI_ROUTES: Record<string, { endpoint: string; resultKey: string; ext: string }> = {
  ai_ocr: { endpoint: "/api/ai/ocr", resultKey: "text", ext: "txt" },
  extract_data: { endpoint: "/api/ai/ocr", resultKey: "text", ext: "txt" },
  compare_pdfs: { endpoint: "/api/ai/ocr", resultKey: "text", ext: "txt" },
};

export function GenericAITool({
  toolId,
  toolName,
  toolTier,
}: {
  toolId: string;
  toolName: string;
  toolTier: TaskTier;
}) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [resultText, setResultText] = useState("");
  const [uploadedFileName, setUploadedFileName] = useState("");
  const createTask = useCreateTask();
  const { toast } = useToast();

  const handleUpload = async (file: File) => {
    setUploadedFileName(file.name);
    setIsProcessing(true);
    try {
      const sessionId = localStorage.getItem("session_id") || "guest";
      await createTask.mutateAsync({
        data: { toolId, sessionId, fileName: file.name, fileSize: file.size },
      });

      const text = await extractTextFromPDF(file);
      const route = AI_ROUTES[toolId];

      if (route && text.trim().length > 0) {
        const res = await fetch(route.endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text }),
        });
        if (!res.ok) throw new Error("AI processing failed");
        const data = await res.json();
        setResultText(data[route.resultKey] ?? text);
      } else {
        setResultText(text || "No extractable text found in this PDF.");
      }

      localStorage.setItem("has_processed_files", "true");
      setIsProcessing(false);
      setShowModal(true);
    } catch (e) {
      setIsProcessing(false);
      toast({
        variant: "destructive",
        title: "Processing failed",
        description: e instanceof Error ? e.message : "Failed to process with AI.",
      });
    }
  };

  const handleDownload = () => {
    if (resultText) {
      const blob = new Blob([resultText], { type: "text/plain;charset=utf-8" });
      const ext = AI_ROUTES[toolId]?.ext ?? "txt";
      const baseName = uploadedFileName.replace(/\.[^/.]+$/, "");
      triggerDownload(blob, `${toolId.replace(/_/g, "-")}-${baseName}.${ext}`);
    }
    setShowModal(false);
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="bg-purple-50/50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-900 rounded-lg p-4 flex items-center justify-center gap-2 text-sm text-purple-700 dark:text-purple-400 font-medium">
        <Sparkles className="w-4 h-4 flex-shrink-0" />
        Powered by AI Models
      </div>

      <UploadZone onUpload={handleUpload} isProcessing={isProcessing} />

      <DownloadModal
        isOpen={showModal}
        tier={toolTier}
        onClose={() => setShowModal(false)}
        onDownload={handleDownload}
        onPay={handleDownload}
      />
    </div>
  );
}
