import { useState } from "react";
import { Loader2, ArrowRight } from "lucide-react";
import { Button } from "../ui/button";
import { useToast } from "../../hooks/use-toast";
import { UploadZone } from "../UploadZone";
import { compressPDF, triggerDownload } from "../../lib/pdf-utils";

export function CompressPDF() {
  const [file, setFile] = useState<File | null>(null);
  const [compressedBlob, setCompressedBlob] = useState<Blob | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const handleUpload = (uploadedFile: File) => {
    setFile(uploadedFile);
    setCompressedBlob(null);
  };

  const handleCompress = async () => {
    if (!file) return;
    setIsProcessing(true);
    try {
      const blob = await compressPDF(file);
      setCompressedBlob(blob);
      localStorage.setItem("has_processed_files", "true");
      toast({ title: "Success", description: "PDF compressed successfully!" });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to compress PDF.",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  if (!file) {
    return <UploadZone onUpload={handleUpload} />;
  }

  return (
    <div className="max-w-md mx-auto space-y-8 bg-card p-8 rounded-2xl border shadow-sm text-center">
      <div>
        <h3 className="font-medium text-lg truncate mb-1">{file.name}</h3>
        <p className="text-muted-foreground text-sm">
          Original size: {formatSize(file.size)}
        </p>
      </div>

      {!compressedBlob ? (
        <Button
          size="lg"
          className="w-full"
          onClick={handleCompress}
          disabled={isProcessing}
          data-testid="compress-btn"
        >
          {isProcessing ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Compressing...
            </>
          ) : (
            "Compress PDF"
          )}
        </Button>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-center gap-4 text-sm font-medium">
            <div className="p-4 bg-muted rounded-xl">
              <span className="block text-muted-foreground mb-1 text-xs">Original</span>
              {formatSize(file.size)}
            </div>
            <ArrowRight className="w-5 h-5 text-muted-foreground" />
            <div className="p-4 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded-xl border border-green-200 dark:border-green-900/50">
              <span className="block text-green-600/70 dark:text-green-500/70 mb-1 text-xs">Compressed</span>
              {formatSize(compressedBlob.size)}
            </div>
          </div>
          
          <div className="text-sm font-medium text-green-600">
            {((1 - compressedBlob.size / file.size) * 100).toFixed(0)}% smaller
          </div>

          <Button
            size="lg"
            className="w-full"
            onClick={() => triggerDownload(compressedBlob, `compressed-${file.name}`)}
            data-testid="download-btn"
          >
            Download Compressed PDF
          </Button>
        </div>
      )}
    </div>
  );
}
