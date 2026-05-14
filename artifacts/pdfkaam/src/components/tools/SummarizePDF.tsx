import { useState } from "react";
import { Loader2, Copy, Download } from "lucide-react";
import { Button } from "../ui/button";
import { useToast } from "../../hooks/use-toast";
import { UploadZone } from "../UploadZone";
import { DownloadModal } from "../DownloadModal";
import { extractTextFromPDF } from "../../lib/pdf-extract";
import type { TaskTier } from "@workspace/api-client-react";

export function SummarizePDF({ toolTier }: { toolTier: TaskTier }) {
  const [file, setFile] = useState<File | null>(null);
  const [extractedText, setExtractedText] = useState("");
  const [summary, setSummary] = useState("");
  const [status, setStatus] = useState<"idle" | "extracting" | "ready" | "summarizing" | "done">("idle");
  const [showModal, setShowModal] = useState(false);
  const { toast } = useToast();

  const handleUpload = async (uploadedFile: File) => {
    setFile(uploadedFile);
    setStatus("extracting");
    try {
      const text = await extractTextFromPDF(uploadedFile);
      setExtractedText(text);
      setStatus("ready");
    } catch (e) {
      toast({ variant: "destructive", title: "Error", description: "Failed to extract text from PDF." });
      setFile(null);
      setStatus("idle");
    }
  };

  const handleSummarize = async () => {
    setStatus("summarizing");
    try {
      const res = await fetch("/api/ai/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: extractedText }),
      });
      if (!res.ok) throw new Error("Failed to summarize");
      const data = await res.json();
      setSummary(data.summary || "Summary generated.");
      setStatus("done");
      localStorage.setItem("has_processed_files", "true");
    } catch (error) {
      toast({ variant: "destructive", title: "Error", description: "Failed to generate summary." });
      setStatus("ready");
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(summary);
    toast({ title: "Copied", description: "Summary copied to clipboard." });
  };

  const handleDownload = () => {
    const blob = new Blob([summary], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `summary-${file?.name}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    setShowModal(false);
  };

  if (!file) {
    return <UploadZone onUpload={handleUpload} isProcessing={status === "extracting"} />;
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {status === "ready" && (
        <div className="bg-card p-8 rounded-xl border text-center space-y-4">
          <h3 className="font-semibold text-lg">Ready to summarize</h3>
          <p className="text-muted-foreground">{file.name}</p>
          <Button size="lg" onClick={handleSummarize} data-testid="summarize-btn">
            Summarize PDF
          </Button>
        </div>
      )}

      {status === "summarizing" && (
        <div className="bg-card p-12 rounded-xl border text-center space-y-4">
          <Loader2 className="w-8 h-8 animate-spin mx-auto text-primary" />
          <p className="text-lg font-medium">Generating summary with AI...</p>
        </div>
      )}

      {status === "done" && (
        <div className="bg-card rounded-xl border overflow-hidden">
          <div className="p-4 border-b bg-muted/30 flex justify-between items-center">
            <h3 className="font-semibold">AI Summary</h3>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={copyToClipboard}>
                <Copy className="w-4 h-4 mr-2" />
                Copy
              </Button>
              <Button size="sm" onClick={() => setShowModal(true)}>
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
            </div>
          </div>
          <div className="p-6 prose dark:prose-invert max-w-none whitespace-pre-wrap">
            {summary}
          </div>
        </div>
      )}

      <DownloadModal
        isOpen={showModal}
        tier={toolTier}
        onClose={() => setShowModal(false)}
        onDownload={handleDownload}
        onPay={() => handleDownload()} // Simplify mock payment
      />
    </div>
  );
}
