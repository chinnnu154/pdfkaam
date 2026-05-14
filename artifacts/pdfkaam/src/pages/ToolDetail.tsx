import React, { useState } from "react";
import { useParams } from "wouter";
import { Link } from "wouter";
import { useGetTool, useCreateTask, useUnlockTask } from "@workspace/api-client-react";
import { UploadZone } from "../components/UploadZone";
import { DownloadModal } from "../components/DownloadModal";
import { ChevronRight, FileText, Zap, ShieldCheck } from "lucide-react";
import { Skeleton } from "../components/ui/skeleton";
import { Badge } from "../components/ui/badge";
import { useToast } from "../hooks/use-toast";

export default function ToolDetail() {
  const { id } = useParams();
  const { data: tool, isLoading } = useGetTool(id || "");
  const createTask = useCreateTask();
  const unlockTask = useUnlockTask();
  const { toast } = useToast();
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [currentTaskId, setCurrentTaskId] = useState<string | null>(null);

  const handleUpload = async (file: File) => {
    if (!tool) return;
    setIsProcessing(true);
    
    try {
      // Simulate network delay for upload
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const sessionId = localStorage.getItem("session_id") || "guest";
      
      // Real API call
      const task = await createTask.mutateAsync({
        data: {
          toolId: tool.id,
          sessionId,
          fileName: file.name,
          fileSize: file.size
        }
      });
      
      setCurrentTaskId(task.id);

      // Simulate processing time
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Mark that the user has processed files so the beforeunload warning fires
      localStorage.setItem("has_processed_files", "true");

      setIsProcessing(false);

      if (tool.tier === "basic") {
        // Free tools download immediately
        handleDownload(task.id);
      } else {
        // Mid/AI tools show modal
        setShowModal(true);
      }
    } catch (error) {
      setIsProcessing(false);
      toast({
        variant: "destructive",
        title: "Processing Failed",
        description: "There was an error processing your file. Please try again."
      });
    }
  };

  const handleDownload = (taskId = currentTaskId) => {
    setShowModal(false);
    toast({
      title: "Download Started",
      description: "Your file is downloading. It will be securely deleted from our servers in 1 hour."
    });
    // In reality this would trigger a window.open to the signed URL
  };

  const handlePay = async () => {
    if (!currentTaskId) return;
    
    // Simulate payment flow
    toast({ title: "Redirecting to Razorpay..." });
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    try {
      await unlockTask.mutateAsync({
        taskId: currentTaskId,
        data: { method: "payment", paymentId: "mock_pay_" + Date.now() }
      });
      
      handleDownload();
    } catch (e) {
      toast({ variant: "destructive", title: "Payment Failed" });
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl space-y-8">
        <Skeleton className="h-6 w-48" />
        <div className="text-center space-y-4 pt-8">
          <Skeleton className="h-10 w-64 mx-auto" />
          <Skeleton className="h-4 w-96 mx-auto" />
        </div>
        <Skeleton className="h-[400px] w-full rounded-2xl" />
      </div>
    );
  }

  if (!tool) {
    return <div className="text-center py-20">Tool not found.</div>;
  }

  const isAI = tool.tier === "ai";

  return (
    <div className={`min-h-[calc(100vh-200px)] ${isAI ? 'bg-gradient-to-b from-purple-50/30 to-background dark:from-purple-950/10' : ''}`}>
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Breadcrumbs */}
        <nav className="flex items-center text-sm text-muted-foreground mb-12">
          <Link href="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="w-4 h-4 mx-1" />
          <Link href="/tools" className="hover:text-foreground">Tools</Link>
          <ChevronRight className="w-4 h-4 mx-1" />
          <span className="text-foreground font-medium">{tool.name}</span>
        </nav>

        {/* Header */}
        <div className="text-center mb-12">
          <div className={`mx-auto w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-sm ${isAI ? 'bg-purple-100 text-purple-600' : 'bg-primary/10 text-primary'}`}>
            {isAI ? <Zap className="w-8 h-8" /> : <FileText className="w-8 h-8" />}
          </div>
          
          <div className="flex items-center justify-center gap-3 mb-4">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">{tool.name}</h1>
            {tool.tier === "basic" && <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none">Free</Badge>}
            {tool.tier === "mid" && <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 border-none">Standard</Badge>}
            {tool.tier === "ai" && <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-100 border-none">AI Powered</Badge>}
          </div>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {tool.description}
          </p>
        </div>

        {/* Upload Area */}
        <div className="mb-12">
          <UploadZone onUpload={handleUpload} isProcessing={isProcessing} />
        </div>

        {/* Trust markers */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 text-sm text-muted-foreground border-t pt-8">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-green-500" />
            <span>Files are encrypted with TLS</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-green-500" />
            <span>Auto-deleted after 1 hour</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-green-500" />
            <span>100% GDPR & DPDP Compliant</span>
          </div>
        </div>
      </div>

      <DownloadModal 
        isOpen={showModal} 
        tier={tool.tier} 
        onClose={() => setShowModal(false)}
        onDownload={handleDownload}
        onPay={handlePay}
      />
    </div>
  );
}
