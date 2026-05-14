import { useState } from "react";
import { Loader2, RotateCw, RotateCcw } from "lucide-react";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Input } from "../ui/input";
import { useToast } from "../../hooks/use-toast";
import { UploadZone } from "../UploadZone";
import { rotatePDF, getPDFPageCount, triggerDownload } from "../../lib/pdf-utils";

export function RotatePDF() {
  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState<number>(0);
  const [mode, setMode] = useState<"all" | "specific">("all");
  const [specificPages, setSpecificPages] = useState("");
  const [angle, setAngle] = useState<90 | 180 | 270>(90);
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const handleUpload = async (uploadedFile: File) => {
    try {
      const count = await getPDFPageCount(uploadedFile);
      setFile(uploadedFile);
      setPageCount(count);
    } catch (e) {
      toast({ variant: "destructive", title: "Error", description: "Could not read PDF." });
    }
  };

  const handleRotate = async () => {
    if (!file) return;
    setIsProcessing(true);
    try {
      let indices: number[] | undefined;
      if (mode === "specific" && specificPages) {
        indices = specificPages
          .split(",")
          .map((s) => parseInt(s.trim(), 10) - 1)
          .filter((n) => !isNaN(n) && n >= 0 && n < pageCount);
      }
      
      const blob = await rotatePDF(file, angle, indices);
      triggerDownload(blob, `rotated-${file.name}`);
      localStorage.setItem("has_processed_files", "true");
      toast({ title: "Success", description: "PDF rotated successfully!" });
    } catch (error) {
      toast({ variant: "destructive", title: "Error", description: "Failed to rotate PDF." });
    } finally {
      setIsProcessing(false);
    }
  };

  if (!file) {
    return <UploadZone onUpload={handleUpload} />;
  }

  return (
    <div className="max-w-xl mx-auto space-y-8 bg-card p-6 rounded-xl border">
      <div className="text-center space-y-1">
        <h3 className="font-semibold text-lg">{file.name}</h3>
        <p className="text-muted-foreground text-sm">
          This PDF has {pageCount} pages
        </p>
      </div>

      <RadioGroup
        value={mode}
        onValueChange={(v: "all" | "specific") => setMode(v)}
        className="flex gap-4"
        data-testid="rotate-mode"
      >
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="all" id="r-all" />
          <Label htmlFor="r-all">Rotate all pages</Label>
        </div>
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="specific" id="r-specific" />
          <Label htmlFor="r-specific">Select specific pages</Label>
        </div>
      </RadioGroup>

      {mode === "specific" && (
        <div className="space-y-2">
          <Label htmlFor="specificPages">Pages to rotate (e.g. 1, 3, 5)</Label>
          <Input
            id="specificPages"
            placeholder="1, 3, 5"
            value={specificPages}
            onChange={(e) => setSpecificPages(e.target.value)}
            data-testid="specific-pages-input"
          />
        </div>
      )}

      <div className="space-y-3">
        <Label>Rotation Angle</Label>
        <div className="flex justify-center gap-4">
          <Button
            variant={angle === 270 ? "default" : "outline"}
            className="w-24 h-24 flex flex-col gap-2"
            onClick={() => setAngle(270)}
            data-testid="rotate-left"
          >
            <RotateCcw className="w-8 h-8" />
            <span className="text-xs">Left 90°</span>
          </Button>
          <Button
            variant={angle === 180 ? "default" : "outline"}
            className="w-24 h-24 flex flex-col gap-2"
            onClick={() => setAngle(180)}
            data-testid="rotate-180"
          >
            <RotateCw className="w-8 h-8 rotate-90" />
            <span className="text-xs">180°</span>
          </Button>
          <Button
            variant={angle === 90 ? "default" : "outline"}
            className="w-24 h-24 flex flex-col gap-2"
            onClick={() => setAngle(90)}
            data-testid="rotate-right"
          >
            <RotateCw className="w-8 h-8" />
            <span className="text-xs">Right 90°</span>
          </Button>
        </div>
      </div>

      <Button
        className="w-full"
        size="lg"
        onClick={handleRotate}
        disabled={isProcessing}
        data-testid="apply-rotation-btn"
      >
        {isProcessing ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Applying...
          </>
        ) : (
          "Apply Rotation"
        )}
      </Button>
    </div>
  );
}
