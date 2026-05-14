import { useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { useToast } from "../../hooks/use-toast";
import { UploadZone } from "../UploadZone";
import { addPageNumbers, triggerDownload } from "../../lib/pdf-utils";

export function AddPageNumbers() {
  const [file, setFile] = useState<File | null>(null);
  const [position, setPosition] = useState<"bottom-center" | "bottom-left" | "bottom-right">("bottom-center");
  const [startNumber, setStartNumber] = useState(1);
  const [format, setFormat] = useState<"1" | "Page 1" | "1 of N">("Page 1");
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const handleUpload = (uploadedFile: File) => {
    setFile(uploadedFile);
  };

  const handleAddNumbers = async () => {
    if (!file) return;
    setIsProcessing(true);
    try {
      const blob = await addPageNumbers(file, { position, startNumber, format });
      triggerDownload(blob, `numbered-${file.name}`);
      localStorage.setItem("has_processed_files", "true");
      toast({ title: "Success", description: "Page numbers added!" });
    } catch (error) {
      toast({ variant: "destructive", title: "Error", description: "Failed to add page numbers." });
    } finally {
      setIsProcessing(false);
    }
  };

  const getPreviewText = () => {
    if (format === "1") return String(startNumber);
    if (format === "Page 1") return `Page ${startNumber}`;
    return `${startNumber} of 12`;
  };

  if (!file) {
    return <UploadZone onUpload={handleUpload} />;
  }

  return (
    <div className="max-w-xl mx-auto space-y-8 bg-card p-6 rounded-xl border">
      <div className="text-center">
        <h3 className="font-semibold text-lg">{file.name}</h3>
      </div>

      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Position</Label>
            <Select value={position} onValueChange={(v: any) => setPosition(v)} data-testid="position-select">
              <SelectTrigger>
                <SelectValue placeholder="Select position" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="bottom-left">Bottom Left</SelectItem>
                <SelectItem value="bottom-center">Bottom Center</SelectItem>
                <SelectItem value="bottom-right">Bottom Right</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Format</Label>
            <Select value={format} onValueChange={(v: any) => setFormat(v)} data-testid="format-select">
              <SelectTrigger>
                <SelectValue placeholder="Select format" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">1</SelectItem>
                <SelectItem value="Page 1">Page 1</SelectItem>
                <SelectItem value="1 of N">1 of N</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="start-number">Start Number</Label>
          <Input
            id="start-number"
            type="number"
            min={1}
            value={startNumber}
            onChange={(e) => setStartNumber(parseInt(e.target.value) || 1)}
            data-testid="start-number-input"
          />
        </div>

        <div className="p-4 bg-muted rounded-lg text-center">
          <span className="text-xs text-muted-foreground uppercase tracking-wider block mb-2">Preview</span>
          <span className="font-medium">{getPreviewText()}</span>
        </div>

        <Button
          className="w-full"
          size="lg"
          onClick={handleAddNumbers}
          disabled={isProcessing}
          data-testid="add-numbers-btn"
        >
          {isProcessing ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Processing...
            </>
          ) : (
            "Add Page Numbers"
          )}
        </Button>
      </div>
    </div>
  );
}
