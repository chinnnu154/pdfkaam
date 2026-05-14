import React, { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { UploadCloud, File, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Progress } from "./ui/progress";
import { Button } from "./ui/button";

interface UploadZoneProps {
  onUpload: (file: File) => void;
  isProcessing?: boolean;
}

export function UploadZone({ onUpload, isProcessing = false }: UploadZoneProps) {
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setError(null);
    if (acceptedFiles.length === 0) return;
    
    const file = acceptedFiles[0];
    if (file.size > 50 * 1024 * 1024) {
      setError("File is too large. Maximum size is 50MB.");
      return;
    }
    
    onUpload(file);
  }, [onUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    maxFiles: 1,
    accept: {
      'application/pdf': ['.pdf'],
      'image/*': ['.png', '.jpg', '.jpeg'],
      'application/msword': ['.doc', '.docx'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx', '.xls']
    }
  });

  return (
    <div className="w-full max-w-3xl mx-auto">
      <AnimatePresence mode="wait">
        {!isProcessing ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            {...getRootProps()}
            className={`
              relative overflow-hidden group cursor-pointer rounded-2xl border-2 border-dashed
              p-12 text-center transition-all duration-200 ease-in-out
              ${isDragActive 
                ? 'border-primary bg-primary/5 scale-[1.02]' 
                : 'border-muted-foreground/25 hover:border-primary/50 hover:bg-muted/50 bg-card'}
            `}
          >
            <input {...getInputProps()} />
            
            <div className="flex flex-col items-center justify-center gap-4">
              <div className={`
                p-4 rounded-full transition-colors duration-200
                ${isDragActive ? 'bg-primary/20 text-primary' : 'bg-muted text-muted-foreground group-hover:text-primary group-hover:bg-primary/10'}
              `}>
                <UploadCloud className="w-10 h-10" />
              </div>
              
              <div>
                <h3 className="text-xl font-semibold mb-2">
                  {isDragActive ? "Drop it here!" : "Drop your PDF here or click to upload"}
                </h3>
                <p className="text-sm text-muted-foreground max-w-sm mx-auto">
                  Supports PDF, Images, Word, Excel — up to 50MB. We guarantee 100% security.
                </p>
              </div>

              {error && (
                <div className="flex items-center gap-2 text-destructive text-sm font-medium mt-2 bg-destructive/10 px-3 py-1.5 rounded-md">
                  <AlertCircle className="w-4 h-4" />
                  {error}
                </div>
              )}
              
              <Button className="mt-4 pointer-events-none" variant={isDragActive ? "default" : "secondary"}>
                Select File
              </Button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-card rounded-2xl border p-12 text-center shadow-sm"
          >
            <div className="flex flex-col items-center justify-center gap-6">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping" />
                <div className="relative bg-primary/10 p-4 rounded-full">
                  <File className="w-10 h-10 text-primary animate-pulse" />
                </div>
              </div>
              
              <div className="w-full max-w-md space-y-3">
                <h3 className="text-lg font-medium text-foreground">Processing your file...</h3>
                <Progress value={65} className="h-2" />
                <p className="text-sm text-muted-foreground">This usually takes just a few seconds.</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
