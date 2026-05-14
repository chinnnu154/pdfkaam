import { useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Slider } from "../ui/slider";
import { useToast } from "../../hooks/use-toast";
import { UploadZone } from "../UploadZone";
import { addWatermark, triggerDownload } from "../../lib/pdf-utils";

export function AddWatermark() {
  const [file, setFile] = useState<File | null>(null);
  const [text, setText] = useState("");
  const [opacity, setOpacity] = useState([0.25]);
  const [fontSize, setFontSize] = useState([48]);
  const [angle, setAngle] = useState([45]);
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const handleUpload = (uploadedFile: File) => {
    setFile(uploadedFile);
  };

  const handleAddWatermark = async () => {
    if (!file || !text.trim()) return;
    setIsProcessing(true);
    try {
      const blob = await addWatermark(file, text, {
        opacity: opacity[0],
        fontSize: fontSize[0],
        angle: angle[0],
      });
      triggerDownload(blob, `watermarked-${file.name}`);
      localStorage.setItem("has_processed_files", "true");
      toast({ title: "Success", description: "Watermark added successfully!" });
    } catch (error) {
      toast({ variant: "destructive", title: "Error", description: "Failed to add watermark." });
    } finally {
      setIsProcessing(false);
    }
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
        <div className="space-y-2">
          <Label htmlFor="watermark-text">Watermark Text</Label>
          <Input
            id="watermark-text"
            placeholder="CONFIDENTIAL"
            value={text}
            onChange={(e) => setText(e.target.value)}
            data-testid="watermark-text-input"
          />
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between">
              <Label>Opacity</Label>
              <span className="text-sm text-muted-foreground">{opacity[0]}</span>
            </div>
            <Slider
              value={opacity}
              onValueChange={setOpacity}
              min={0.1}
              max={1.0}
              step={0.05}
              data-testid="opacity-slider"
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between">
              <Label>Font Size</Label>
              <span className="text-sm text-muted-foreground">{fontSize[0]}px</span>
            </div>
            <Slider
              value={fontSize}
              onValueChange={setFontSize}
              min={24}
              max={96}
              step={1}
              data-testid="font-size-slider"
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between">
              <Label>Angle</Label>
              <span className="text-sm text-muted-foreground">{angle[0]}°</span>
            </div>
            <Slider
              value={angle}
              onValueChange={setAngle}
              min={0}
              max={90}
              step={1}
              data-testid="angle-slider"
            />
          </div>
        </div>

        <Button
          className="w-full"
          size="lg"
          onClick={handleAddWatermark}
          disabled={!text.trim() || isProcessing}
          data-testid="add-watermark-btn"
        >
          {isProcessing ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Processing...
            </>
          ) : (
            "Add Watermark"
          )}
        </Button>
      </div>
    </div>
  );
}
