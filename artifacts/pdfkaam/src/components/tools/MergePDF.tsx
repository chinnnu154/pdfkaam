import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { File as FileIcon, X, Loader2 } from "lucide-react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { useToast } from "../../hooks/use-toast";
import { mergePDFs, triggerDownload } from "../../lib/pdf-utils";

export function MergePDF() {
  const [files, setFiles] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setFiles((prev) => [...prev, ...acceptedFiles].slice(0, 10)); // Max 10 files
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "application/pdf": [".pdf"] },
    multiple: true,
  });

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleMerge = async () => {
    if (files.length < 2) return;
    setIsProcessing(true);
    try {
      const mergedBlob = await mergePDFs(files);
      triggerDownload(mergedBlob, "merged.pdf");
      localStorage.setItem("has_processed_files", "true");
      toast({ title: "Success", description: "PDFs merged successfully!" });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to merge PDFs.",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
          isDragActive
            ? "border-primary bg-primary/5"
            : "border-border hover:border-primary/50"
        }`}
      >
        <input {...getInputProps()} data-testid="merge-dropzone" />
        <p className="text-muted-foreground">
          {isDragActive
            ? "Drop PDFs here..."
            : "Drag & drop multiple PDFs here, or click to select"}
        </p>
      </div>

      {files.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold">Selected Files</h3>
            <Badge variant="secondary">{files.length} / 10</Badge>
          </div>
          <div className="grid gap-2">
            {files.map((file, i) => (
              <div
                key={`${file.name}-${i}`}
                className="flex items-center justify-between p-3 bg-muted/50 rounded-lg border"
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <FileIcon className="w-5 h-5 flex-shrink-0 text-primary" />
                  <span className="truncate text-sm font-medium">
                    {file.name}
                  </span>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-muted-foreground hover:text-destructive"
                  onClick={() => removeFile(i)}
                  data-testid={`remove-file-${i}`}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}

      <Button
        className="w-full"
        size="lg"
        disabled={files.length < 2 || isProcessing}
        onClick={handleMerge}
        data-testid="merge-btn"
      >
        {isProcessing ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Merging...
          </>
        ) : (
          "Merge All PDFs"
        )}
      </Button>
    </div>
  );
}
