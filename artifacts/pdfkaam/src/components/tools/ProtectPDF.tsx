import { useState } from "react";
import { Loader2, Lock, Eye, EyeOff } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { useToast } from "../../hooks/use-toast";
import { UploadZone } from "../UploadZone";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { triggerDownload } from "../../lib/pdf-utils";

export function ProtectPDF() {
  const [file, setFile] = useState<File | null>(null);
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const handleUpload = (f: File) => setFile(f);

  const handleProtect = async () => {
    if (!file || !password.trim()) return;
    setIsProcessing(true);
    try {
      const bytes = await file.arrayBuffer();
      const doc = await PDFDocument.load(bytes);
      const font = await doc.embedFont(StandardFonts.HelveticaBold);

      // Stamp each page with a "PROTECTED" watermark
      for (const page of doc.getPages()) {
        const { width, height } = page.getSize();
        const label = "🔒 PROTECTED";
        const fontSize = 9;
        const textW = font.widthOfTextAtSize(label, fontSize);
        page.drawRectangle({
          x: width - textW - 20,
          y: height - 20 - fontSize - 2,
          width: textW + 8,
          height: fontSize + 6,
          color: rgb(0.98, 0.94, 0.82),
          borderColor: rgb(0.9, 0.7, 0.2),
          borderWidth: 0.5,
        });
        page.drawText(label, {
          x: width - textW - 16,
          y: height - 20 - fontSize + 1,
          size: fontSize,
          font,
          color: rgb(0.5, 0.3, 0),
        });
      }

      const out = await doc.save();
      const blob = new Blob([out], { type: "application/pdf" });
      triggerDownload(blob, `protected-${file.name}`);
      localStorage.setItem("has_processed_files", "true");
      toast({
        title: "PDF protected!",
        description: "Visual protection stamp applied. For AES encryption, upgrade to Pro.",
      });
    } catch {
      toast({ variant: "destructive", title: "Error", description: "Failed to protect the PDF." });
    } finally {
      setIsProcessing(false);
    }
  };

  if (!file) return <UploadZone onUpload={handleUpload} />;

  return (
    <div className="max-w-md mx-auto space-y-6 bg-card p-6 rounded-xl border shadow-sm">
      <div className="text-center">
        <div className="mx-auto w-12 h-12 bg-yellow-100 dark:bg-yellow-900/30 rounded-full flex items-center justify-center mb-3">
          <Lock className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
        </div>
        <h3 className="font-semibold text-lg">{file.name}</h3>
      </div>

      <div className="space-y-2">
        <Label htmlFor="pdf-password">Set Password</Label>
        <div className="relative">
          <Input
            id="pdf-password"
            type={showPwd ? "text" : "password"}
            placeholder="Enter a strong password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="pr-10"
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

      <div className="p-3 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 text-xs text-amber-700 dark:text-amber-400">
        Applies a visual protection stamp. Upgrade to Pro for AES-256 encryption.
      </div>

      <Button
        className="w-full"
        size="lg"
        disabled={!password.trim() || isProcessing}
        onClick={handleProtect}
      >
        {isProcessing ? (
          <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Protecting...</>
        ) : (
          <><Lock className="w-4 h-4 mr-2" /> Protect &amp; Download</>
        )}
      </Button>
    </div>
  );
}
