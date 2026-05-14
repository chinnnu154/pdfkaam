import React from "react";
import { Link } from "wouter";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { ArrowRight, Settings, FileText, Image, Type, Shield, Eye, Lock, Scissors, Layers, Copy, MessageSquare, Zap } from "lucide-react";
import type { Tool } from "@workspace/api-client-react";

// Mapping icons by name since API returns icon strings
const ICON_MAP: Record<string, React.ReactNode> = {
  "merge": <Layers className="w-6 h-6" />,
  "split": <Scissors className="w-6 h-6" />,
  "compress": <Settings className="w-6 h-6" />,
  "rotate": <Copy className="w-6 h-6" />, // Close enough
  "image-to-pdf": <Image className="w-6 h-6" />,
  "pdf-to-image": <FileText className="w-6 h-6" />,
  "watermark": <Shield className="w-6 h-6" />,
  "page-numbers": <Type className="w-6 h-6" />,
  "reorder": <Layers className="w-6 h-6" />,
  "pdf-to-word": <FileText className="w-6 h-6" />,
  "word-to-pdf": <FileText className="w-6 h-6" />,
  "pdf-to-excel": <FileText className="w-6 h-6" />,
  "excel-to-pdf": <FileText className="w-6 h-6" />,
  "pdf-to-ppt": <FileText className="w-6 h-6" />,
  "unlock": <Lock className="w-6 h-6" />,
  "protect": <Lock className="w-6 h-6" />,
  "sign": <Type className="w-6 h-6" />,
  "edit": <Settings className="w-6 h-6" />,
  "form": <Type className="w-6 h-6" />,
  "chat": <MessageSquare className="w-6 h-6 text-purple-500" />,
  "summarize": <Eye className="w-6 h-6 text-purple-500" />,
  "translate": <Type className="w-6 h-6 text-purple-500" />,
  "ocr": <Settings className="w-6 h-6 text-purple-500" />,
  "extract": <Layers className="w-6 h-6 text-purple-500" />,
  "compare": <FileText className="w-6 h-6 text-purple-500" />
};

interface ToolCardProps {
  tool: Tool;
}

export function ToolCard({ tool }: ToolCardProps) {
  const getBadgeStyle = () => {
    switch (tool.tier) {
      case "basic": return "bg-green-100 text-green-700 hover:bg-green-200 border-green-200";
      case "mid": return "bg-blue-100 text-blue-700 hover:bg-blue-200 border-blue-200";
      case "ai": return "bg-purple-100 text-purple-700 hover:bg-purple-200 border-purple-200";
      default: return "";
    }
  };

  const getBadgeText = () => {
    switch (tool.tier) {
      case "basic": return "Free";
      case "mid": return "1 Ad / ₹29";
      case "ai": return "3 Ads / ₹29";
      default: return "";
    }
  };

  const icon = ICON_MAP[tool.icon] || <FileText className="w-6 h-6" />;
  const isAI = tool.tier === "ai";

  return (
    <Link href={`/tools/${tool.id}`}>
      <Card className={`h-full cursor-pointer transition-all duration-200 hover-elevate hover:border-primary/50 group ${isAI ? 'bg-gradient-to-br from-purple-50/50 to-white dark:from-purple-900/10 dark:to-background border-purple-100 dark:border-purple-900/30' : ''}`}>
        <CardContent className="p-6 flex flex-col h-full">
          <div className="flex justify-between items-start mb-4">
            <div className={`p-3 rounded-xl ${isAI ? 'bg-purple-100 dark:bg-purple-900/30' : 'bg-muted group-hover:bg-primary/10'} transition-colors`}>
              {icon}
            </div>
            <Badge variant="outline" className={getBadgeStyle()}>
              {getBadgeText()}
            </Badge>
          </div>
          
          <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors flex items-center gap-2">
            {tool.name}
            {isAI && <Zap className="w-3.5 h-3.5 text-purple-500 fill-purple-500" />}
          </h3>
          <p className="text-muted-foreground text-sm flex-1 leading-relaxed">
            {tool.description}
          </p>
          
          <div className="mt-4 flex items-center text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-[-10px] group-hover:translate-x-0 duration-200">
            Try now <ArrowRight className="w-4 h-4 ml-1" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
