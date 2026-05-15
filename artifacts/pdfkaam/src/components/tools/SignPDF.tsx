import { useState } from "react";
import { Loader2, PenLine } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { useToast } from "../../hooks/use-toast";
import { UploadZone } from "../UploadZone";
import { PDFDocument, StandardFonts, rgb, degrees } from "pdf-lib";
import { triggerDownload } from "../../lib/pdf-utils";

const POSITIONS = [
  { value: "bottom-right", label: "Bottom Right" },
  { value: "bottom-left", label: "Bottom Left" },
  { value: "bottom-center", label: "Bottom Center" },
  { value: "top-right", label: "Top Right" },
];

type Position = "bottom-right" | "bottom-left" | "bottom-center" | "top-right";

export function SignPDF() {
  const [file, setFile] = useState<File | null>(null);
  const [signerName, setSignerName] = useState("");
  const [position, setPosition] = useState<Position>("bottom-right");
  const [applyToAll, setApplyToAll] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const handleUpload = (f: File) => setFile(f);

  const handleSign = async () => {
    if (!file || !signerName.trim()) return;
    setIsProcessing(true);
    try {
      const bytes = await file.arrayBuffer();
      const doc = await PDFDocument.load(bytes);
      const font = await doc.embedFont(StandardFonts.HelveticaBold);
      const pages = applyToAll ? doc.getPages() : [doc.getPage(doc.getPageCount() - 1)];

      const now = new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
      const signText = `Signed by: ${signerName.trim()}   Date: ${now}`;
      const fontSize = 11;
      const textWidth = font.widthOfTextAtSize(signText, fontSize);

      for (const page of pages) {
        const { width, height } = page.getSize();
        const padding = 28;

        let x = width - textWidth - padding;
        let y = padding;
        if (position === "bottom-left") { x = padding; y = padding; }
        if (position === "bottom-center") { x = (width - textWidth) / 2; y = padding; }
        if (position === "top-right") { x = width - textWidth - padding; y = height - padding - fontSize; }

        // Background
        page.drawRectangle({
          x: x - 8,
          y: y - 6,
          width: textWidth + 16,
          height: fontSize + 12,
          color: rgb(0.98, 0.98, 0.98),
          borderColor: rgb(0.7, 0.7, 0.8),
          borderWidth: 0.5,
          opacity: 0.9,
        });

        // Signature text
        page.drawText(signText, {
          x,
          y: y + 2,
          size: fontSize,
          font,
          color: rgb(0.1, 0.1, 0.4),
        });
      }

      const signed = await doc.save();
      const blob = new Blob([signed], { type: "application/pdf" });
      triggerDownload(blob, `signed-${file.name}`);
      localStorage.setItem("has_processed_files", "true");
      toast({ title: "PDF signed!", description: "Digital signature applied successfully." });
    } catch {
      toast({ variant: "destructive", title: "Error", description: "Failed to sign the PDF." });
    } finally {
      setIsProcessing(false);
    }
  };

  if (!file) return <UploadZone onUpload={handleUpload} />;

  return (
    <div className="max-w-xl mx-auto space-y-6 bg-card p-6 rounded-xl border shadow-sm">
      <div className="text-center">
        <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-3">
          <PenLine className="w-6 h-6 text-primary" />
        </div>
        <h3 className="font-semibold text-lg">{file.name}</h3>
      </div>

      <div className="space-y-2">
        <Label htmlFor="signer-name">Your Name (as it will appear on the PDF)</Label>
        <Input
          id="signer-name"
          placeholder="e.g. Rahul Kumar"
          value={signerName}
          onChange={(e) => setSignerName(e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <Label>Signature Position</Label>
        <Select value={position} onValueChange={(v) => setPosition(v as Position)}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {POSITIONS.map((p) => (
              <SelectItem key={p.value} value={p.value}>{p.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
        <input
          type="checkbox"
          id="apply-all"
          checked={applyToAll}
          onChange={(e) => setApplyToAll(e.target.checked)}
          className="w-4 h-4 accent-primary"
        />
        <Label htmlFor="apply-all" className="cursor-pointer text-sm">
          Apply signature to all pages (default: last page only)
        </Label>
      </div>

      <div className="p-3 bg-muted/40 rounded-lg text-xs text-muted-foreground">
        Preview: <span className="font-medium text-foreground">Signed by: {signerName || "Your Name"}   Date: {new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}</span>
      </div>

      <Button
        className="w-full"
        size="lg"
        disabled={!signerName.trim() || isProcessing}
        onClick={handleSign}
      >
        {isProcessing ? (
          <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Signing...</>
        ) : (
          <><PenLine className="w-4 h-4 mr-2" /> Sign &amp; Download PDF</>
        )}
      </Button>
    </div>
  );
}
