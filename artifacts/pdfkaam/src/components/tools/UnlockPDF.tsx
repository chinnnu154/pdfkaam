import { useState } from "react";
import { Loader2, Unlock, Eye, EyeOff } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { useToast } from "../../hooks/use-toast";
import { UploadZone } from "../UploadZone";
import { PDFDocument } from "pdf-lib";
import { triggerDownload } from "../../lib/pdf-utils";

export function UnlockPDF() {
  const [file, setFile] = useState<File | null>(null);
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [needsPassword, setNeedsPassword] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const handleUpload = async (f: File) => {
    setFile(f);
    setNeedsPassword(false);
    setPassword("");
    // Try to load without password to check if it's encrypted
    try {
      const bytes = await f.arrayBuffer();
      await PDFDocument.load(bytes);
      // Successfully loaded — no password needed
    } catch {
      setNeedsPassword(true);
    }
  };

  const handleUnlock = async () => {
    if (!file) return;
    setIsProcessing(true);
    try {
      const bytes = await file.arrayBuffer();
      let doc: PDFDocument;
      try {
        doc = await PDFDocument.load(bytes, needsPassword ? { password } : {});
      } catch {
        toast({
          variant: "destructive",
          title: "Wrong password",
          description: "The password you entered is incorrect.",
        });
        setIsProcessing(false);
        return;
      }

      const out = await doc.save();
      const blob = new Blob([out], { type: "application/pdf" });
      const baseName = file.name.replace(/^locked-/, "").replace(/^protected-/, "");
      triggerDownload(blob, `unlocked-${baseName}`);
      localStorage.setItem("has_processed_files", "true");
      toast({ title: "PDF unlocked!", description: "Your PDF is now accessible without a password." });
    } catch {
      toast({ variant: "destructive", title: "Error", description: "Failed to unlock this PDF." });
    } finally {
      setIsProcessing(false);
    }
  };

  if (!file) return <UploadZone onUpload={handleUpload} />;

  return (
    <div className="max-w-md mx-auto space-y-6 bg-card p-6 rounded-xl border shadow-sm text-center">
      <div className="mx-auto w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
        <Unlock className="w-6 h-6 text-green-600 dark:text-green-400" />
      </div>
      <div>
        <h3 className="font-semibold text-lg">{file.name}</h3>
        {needsPassword ? (
          <p className="text-sm text-muted-foreground mt-1">This PDF is password-protected. Enter the password below.</p>
        ) : (
          <p className="text-sm text-green-600 dark:text-green-400 mt-1">This PDF has no password lock. Ready to unlock.</p>
        )}
      </div>

      {needsPassword && (
        <div className="space-y-2 text-left">
          <Label htmlFor="unlock-password">PDF Password</Label>
          <div className="relative">
            <Input
              id="unlock-password"
              type={showPwd ? "text" : "password"}
              placeholder="Enter the PDF password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="pr-10"
              onKeyDown={(e) => e.key === "Enter" && handleUnlock()}
            />
            <button
              type="button"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              onClick={() => setShowPwd(s => !s)}
            >
              {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>
      )}

      <Button
        className="w-full"
        size="lg"
        disabled={(needsPassword && !password.trim()) || isProcessing}
        onClick={handleUnlock}
      >
        {isProcessing ? (
          <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Unlocking...</>
        ) : (
          <><Unlock className="w-4 h-4 mr-2" /> Unlock &amp; Download</>
        )}
      </Button>
    </div>
  );
}
