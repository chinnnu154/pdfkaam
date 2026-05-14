import { useState, useCallback, useEffect } from "react";
import { useDropzone } from "react-dropzone";
import { X, Loader2, Image as ImageIcon } from "lucide-react";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { Switch } from "../ui/switch";
import { useToast } from "../../hooks/use-toast";
import { imagesToPDF, triggerDownload } from "../../lib/pdf-utils";

export function ImagesToPDF() {
  const [files, setFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [fitToPage, setFitToPage] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setFiles((prev) => [...prev, ...acceptedFiles]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/jpeg": [".jpg", ".jpeg"],
      "image/png": [".png"],
      "image/webp": [".webp"],
    },
    multiple: true,
  });

  useEffect(() => {
    const urls = files.map((file) => URL.createObjectURL(file));
    setPreviews(urls);
    return () => urls.forEach((url) => URL.revokeObjectURL(url));
  }, [files]);

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleConvert = async () => {
    if (files.length === 0) return;
    setIsProcessing(true);
    try {
      const blob = await imagesToPDF(files, fitToPage);
      triggerDownload(blob, "images.pdf");
      localStorage.setItem("has_processed_files", "true");
      toast({ title: "Success", description: "Images converted to PDF!" });
    } catch (error) {
      toast({ variant: "destructive", title: "Error", description: "Failed to convert images." });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-8">
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
          isDragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
        }`}
      >
        <input {...getInputProps()} data-testid="images-dropzone" />
        <div className="flex flex-col items-center gap-2">
          <div className="p-3 bg-muted rounded-full">
            <ImageIcon className="w-6 h-6 text-muted-foreground" />
          </div>
          <p className="text-muted-foreground">
            Drag & drop images here (JPG, PNG, WEBP), or click to select
          </p>
        </div>
      </div>

      {files.length > 0 && (
        <div className="space-y-6">
          <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg border">
            <div className="flex items-center gap-3">
              <Switch
                id="fit-to-page"
                checked={fitToPage}
                onCheckedChange={setFitToPage}
                data-testid="fit-to-page-switch"
              />
              <Label htmlFor="fit-to-page" className="cursor-pointer">
                Fit to A4 page size
              </Label>
            </div>
            <span className="text-sm text-muted-foreground">{files.length} images</span>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
            {previews.map((preview, i) => (
              <div key={i} className="relative group aspect-square rounded-lg border overflow-hidden bg-muted">
                <img
                  src={preview}
                  alt={`Preview ${i}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Button
                    variant="destructive"
                    size="icon"
                    className="w-8 h-8 rounded-full"
                    onClick={() => removeFile(i)}
                    data-testid={`remove-image-${i}`}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
                <div className="absolute top-1 left-1 bg-black/60 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full">
                  {i + 1}
                </div>
              </div>
            ))}
          </div>

          <Button
            className="w-full"
            size="lg"
            onClick={handleConvert}
            disabled={isProcessing}
            data-testid="convert-images-btn"
          >
            {isProcessing ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Converting...
              </>
            ) : (
              "Convert to PDF"
            )}
          </Button>
        </div>
      )}
    </div>
  );
}
