import { useState } from "react";
import { Loader2, Copy, Download, Languages } from "lucide-react";
import { Button } from "../ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { useToast } from "../../hooks/use-toast";
import { UploadZone } from "../UploadZone";
import { DownloadModal } from "../DownloadModal";
import { extractTextFromPDF } from "../../lib/pdf-extract";
import type { TaskTier } from "@workspace/api-client-react";

const LANGUAGES = [
  "Hindi", "Bengali", "Telugu", "Marathi", "Tamil", "Gujarati", "Kannada", 
  "Malayalam", "Punjabi", "Oodia", "English", "Spanish", "French", "German", 
  "Japanese", "Chinese", "Arabic"
];

export function TranslatePDF({ toolTier }: { toolTier: TaskTier }) {
  const [file, setFile] = useState<File | null>(null);
  const [extractedText, setExtractedText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [targetLanguage, setTargetLanguage] = useState("Hindi");
  const [status, setStatus] = useState<"idle" | "extracting" | "ready" | "translating" | "done">("idle");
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

  const handleTranslate = async () => {
    setStatus("translating");
    try {
      const res = await fetch("/api/ai/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: extractedText, targetLanguage }),
      });
      if (!res.ok) throw new Error("Failed to translate");
      const data = await res.json();
      setTranslatedText(data.translation || "Translation complete.");
      setStatus("done");
      localStorage.setItem("has_processed_files", "true");
    } catch (error) {
      toast({ variant: "destructive", title: "Error", description: "Failed to translate PDF." });
      setStatus("ready");
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(translatedText);
    toast({ title: "Copied", description: "Translation copied to clipboard." });
  };

  const handleDownload = () => {
    const blob = new Blob([translatedText], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `translated-${file?.name}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    setShowModal(false);
  };

  if (!file) {
    return <UploadZone onUpload={handleUpload} isProcessing={status === "extracting"} />;
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {(status === "ready" || status === "translating") && (
        <div className="bg-card p-8 rounded-xl border text-center space-y-6">
          <div>
            <h3 className="font-semibold text-lg mb-1">{file.name}</h3>
            <p className="text-muted-foreground text-sm">Text extracted and ready</p>
          </div>

          <div className="max-w-xs mx-auto space-y-2">
            <Select value={targetLanguage} onValueChange={setTargetLanguage} disabled={status === "translating"}>
              <SelectTrigger>
                <SelectValue placeholder="Select language" />
              </SelectTrigger>
              <SelectContent>
                {LANGUAGES.map(l => <SelectItem key={l} value={l}>{l}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>

          <Button 
            size="lg" 
            className="w-full max-w-xs" 
            onClick={handleTranslate} 
            disabled={status === "translating"}
            data-testid="translate-btn"
          >
            {status === "translating" ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Translating...
              </>
            ) : (
              <>
                <Languages className="w-4 h-4 mr-2" />
                Translate to {targetLanguage}
              </>
            )}
          </Button>
        </div>
      )}

      {status === "done" && (
        <div className="bg-card rounded-xl border overflow-hidden flex flex-col h-[500px]">
          <div className="p-4 border-b bg-muted/30 flex justify-between items-center">
            <h3 className="font-semibold">Translation ({targetLanguage})</h3>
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
          <div className="p-6 flex-1 overflow-y-auto whitespace-pre-wrap text-sm leading-relaxed">
            {translatedText}
          </div>
        </div>
      )}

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
