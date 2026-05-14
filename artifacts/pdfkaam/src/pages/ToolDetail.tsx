import { useParams } from "wouter";
import { Link } from "wouter";
import { useGetTool } from "@workspace/api-client-react";
import { ToolProcessor } from "../components/tools/ToolProcessor";
import { AdBanner } from "../components/AdBanner";
import { ChevronRight, FileText, Zap, ShieldCheck } from "lucide-react";
import { Skeleton } from "../components/ui/skeleton";
import { Badge } from "../components/ui/badge";

export default function ToolDetail() {
  const { id } = useParams();
  const { data: tool, isLoading } = useGetTool(id || "");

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
    <div className={`min-h-[calc(100vh-200px)] ${isAI ? "bg-gradient-to-b from-purple-50/30 to-background" : ""}`}>
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center text-sm text-muted-foreground mb-8" data-testid="breadcrumb">
          <Link href="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="w-4 h-4 mx-1" />
          <Link href="/tools" className="hover:text-foreground">Tools</Link>
          <ChevronRight className="w-4 h-4 mx-1" />
          <span className="text-foreground font-medium">{tool.name}</span>
        </nav>

        {/* Two-column layout: main content + sidebar ad */}
        <div className="flex gap-8 items-start">
          {/* Main column */}
          <div className="flex-1 min-w-0">
            {/* Header */}
            <div className="text-center mb-10">
              <div className={`mx-auto w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-sm ${isAI ? "bg-purple-100 text-purple-600" : "bg-primary/10 text-primary"}`}>
                {isAI ? <Zap className="w-8 h-8" /> : <FileText className="w-8 h-8" />}
              </div>

              <div className="flex items-center justify-center gap-3 mb-4">
                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">{tool.name}</h1>
                {tool.tier === "basic" && <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none">Free</Badge>}
                {tool.tier === "mid"   && <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 border-none">Standard</Badge>}
                {tool.tier === "ai"   && <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-100 border-none">AI Powered</Badge>}
              </div>

              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                {tool.description}
              </p>
            </div>

            {/* Tool Processor */}
            <div className="mb-10">
              <ToolProcessor toolId={tool.id} toolName={tool.name} toolTier={tool.tier} />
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

          {/* Sidebar ad — desktop only */}
          <aside className="hidden lg:block w-[300px] flex-shrink-0 pt-[180px]">
            <AdBanner size="rectangle" className="sticky top-24" data-testid="sidebar-ad" />
          </aside>
        </div>
      </div>
    </div>
  );
}
