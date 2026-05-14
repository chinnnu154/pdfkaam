import { useState } from "react";
import { UploadZone } from "../UploadZone";
import { DownloadModal } from "../DownloadModal";
import { useCreateTask } from "@workspace/api-client-react";
import type { TaskTier } from "@workspace/api-client-react";
import { useToast } from "../../hooks/use-toast";
import { Sparkles } from "lucide-react";

export function GenericAITool({ toolId, toolName, toolTier }: { toolId: string; toolName: string; toolTier: TaskTier }) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const createTask = useCreateTask();
  const { toast } = useToast();

  const handleUpload = async (file: File) => {
    setIsProcessing(true);
    try {
      const sessionId = localStorage.getItem("session_id") || "guest";
      
      await createTask.mutateAsync({
        data: { toolId, sessionId, fileName: file.name, fileSize: file.size }
      });

      // Simulate AI processing time
      await new Promise(r => setTimeout(r, 4000));
      
      localStorage.setItem("has_processed_files", "true");
      setIsProcessing(false);
      setShowModal(true);
    } catch (e) {
      setIsProcessing(false);
      toast({ variant: "destructive", title: "Error", description: "Failed to process with AI." });
    }
  };

  const handleDownload = () => {
    setShowModal(false);
    toast({ title: "Complete", description: "AI processing finished and downloaded." });
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="bg-purple-50/50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-900 rounded-lg p-4 flex items-center justify-center gap-2 text-sm text-purple-700 dark:text-purple-400 font-medium">
        <Sparkles className="w-4 h-4" />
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
