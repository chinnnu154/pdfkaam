import React from "react";
import type { TaskTier } from "@workspace/api-client-react";

import { MergePDF } from "./MergePDF";
import { SplitPDF } from "./SplitPDF";
import { CompressPDF } from "./CompressPDF";
import { RotatePDF } from "./RotatePDF";
import { ImagesToPDF } from "./ImagesToPDF";
import { AddWatermark } from "./AddWatermark";
import { AddPageNumbers } from "./AddPageNumbers";
import { SummarizePDF } from "./SummarizePDF";
import { ChatPDF } from "./ChatPDF";
import { TranslatePDF } from "./TranslatePDF";
import { SignPDF } from "./SignPDF";
import { ProtectPDF } from "./ProtectPDF";
import { UnlockPDF } from "./UnlockPDF";
import { GenericMidTool } from "./GenericMidTool";
import { GenericAITool } from "./GenericAITool";

const toolMap: Record<string, React.ComponentType<any>> = {
  // Basic — fully client-side with pdf-lib
  merge_pdf: MergePDF,
  split_pdf: SplitPDF,
  compress_pdf: CompressPDF,
  rotate_pdf: RotatePDF,
  images_to_pdf: ImagesToPDF,
  add_watermark: AddWatermark,
  add_page_numbers: AddPageNumbers,

  // Mid — real client-side where possible, original-download fallback for conversions
  pdf_to_word: GenericMidTool,
  word_to_pdf: GenericMidTool,
  pdf_to_excel: GenericMidTool,
  excel_to_pdf: GenericMidTool,
  pdf_to_ppt: GenericMidTool,
  protect_pdf: ProtectPDF,
  unlock_pdf: UnlockPDF,
  sign_pdf: SignPDF,
  edit_pdf: GenericMidTool,
  fill_forms: GenericMidTool,

  // AI — pdfjs text extraction + OpenRouter
  summarize_pdf: SummarizePDF,
  chat_pdf: ChatPDF,
  translate_pdf: TranslatePDF,
  ai_ocr: GenericAITool,
  extract_data: GenericAITool,
  compare_pdfs: GenericAITool,
};

interface ToolProcessorProps {
  toolId: string;
  toolName: string;
  toolTier: TaskTier;
}

export function ToolProcessor({ toolId, toolName, toolTier }: ToolProcessorProps) {
  const Component = toolMap[toolId];

  if (!Component) {
    return (
      <div className="text-center p-12 bg-card rounded-xl border">
        <h3 className="font-semibold text-lg text-destructive">Tool Not Found</h3>
        <p className="text-muted-foreground mt-2">The UI for "{toolName}" is not available yet.</p>
      </div>
    );
  }

  return <Component toolId={toolId} toolName={toolName} toolTier={toolTier} />;
}
