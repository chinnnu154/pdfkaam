import { useState } from "react";
import JSZip from "jszip";
import { Loader2 } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { useToast } from "../../hooks/use-toast";
import { UploadZone } from "../UploadZone";
import {
  splitPDFEveryPage,
  splitPDFByRanges,
  getPDFPageCount,
  triggerDownload,
} from "../../lib/pdf-utils";

export function SplitPDF() {
  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState<number>(0);
  const [mode, setMode] = useState<"every" | "range" | "extract">("every");
  const [rangeInput, setRangeInput] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const handleUpload = async (uploadedFile: File) => {
    try {
      const count = await getPDFPageCount(uploadedFile);
      setFile(uploadedFile);
      setPageCount(count);
    } catch (e) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not read PDF.",
      });
    }
  };

  const handleSplit = async () => {
    if (!file) return;
    setIsProcessing(true);
    try {
      let results: { name: string; blob: Blob }[] = [];

      if (mode === "every") {
        results = await splitPDFEveryPage(file);
      } else {
        if (!rangeInput) {
          throw new Error("Please enter a valid range.");
        }
        results = await splitPDFByRanges(file, rangeInput);
      }

      if (results.length === 1) {
        triggerDownload(results[0].blob, results[0].name);
      } else {
        const zip = new JSZip();
        results.forEach((r) => zip.file(r.name, r.blob));
        const zipBlob = await zip.generateAsync({ type: "blob" });
        triggerDownload(zipBlob, "split_pdfs.zip");
      }

      localStorage.setItem("has_processed_files", "true");
      toast({ title: "Success", description: "PDF split successfully!" });
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message || "Failed to split PDF.",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  if (!file) {
    return <UploadZone onUpload={handleUpload} />;
  }

  return (
    <div className="space-y-6 max-w-xl mx-auto bg-card p-6 rounded-xl border">
      <div className="text-center space-y-1">
        <h3 className="font-semibold text-lg">{file.name}</h3>
        <p className="text-muted-foreground text-sm">
          This PDF has <strong className="text-foreground">{pageCount}</strong>{" "}
          pages
        </p>
      </div>

      <RadioGroup
        value={mode}
        onValueChange={(v: "every" | "range" | "extract") => setMode(v)}
        className="space-y-4"
        data-testid="split-mode"
      >
        <div className="flex items-start space-x-3">
          <RadioGroupItem value="every" id="every" className="mt-1" />
          <Label htmlFor="every" className="leading-snug cursor-pointer">
            <span className="block font-medium">
              Split every page into separate PDF
            </span>
            <span className="text-muted-foreground text-sm font-normal">
              Extracts all {pageCount} pages into individual files.
            </span>
          </Label>
        </div>
        <div className="flex items-start space-x-3">
          <RadioGroupItem value="range" id="range" className="mt-1" />
          <Label htmlFor="range" className="leading-snug cursor-pointer">
            <span className="block font-medium">Split by range</span>
            <span className="text-muted-foreground text-sm font-normal">
              Enter ranges like: 1-3, 4-6, 7-10
            </span>
          </Label>
        </div>
        <div className="flex items-start space-x-3">
          <RadioGroupItem value="extract" id="extract" className="mt-1" />
          <Label htmlFor="extract" className="leading-snug cursor-pointer">
            <span className="block font-medium">Extract specific pages</span>
            <span className="text-muted-foreground text-sm font-normal">
              e.g. 1, 3, 5
            </span>
          </Label>
        </div>
      </RadioGroup>

      {(mode === "range" || mode === "extract") && (
        <div className="space-y-2">
          <Label htmlFor="rangeInput">Pages to extract</Label>
          <Input
            id="rangeInput"
            placeholder={mode === "range" ? "1-3, 4-6" : "1, 3, 5"}
            value={rangeInput}
            onChange={(e) => setRangeInput(e.target.value)}
            data-testid="range-input"
          />
        </div>
      )}

      <Button
        className="w-full"
        size="lg"
        onClick={handleSplit}
        disabled={isProcessing}
        data-testid="split-btn"
      >
        {isProcessing ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Processing...
          </>
        ) : (
          "Split PDF"
        )}
      </Button>
    </div>
  );
}
