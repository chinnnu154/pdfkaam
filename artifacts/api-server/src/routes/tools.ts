import { Router } from "express";

const router = Router();

const TOOLS = [
  // Basic - Free
  { id: "merge_pdf", name: "Merge PDF", description: "Combine multiple PDF files into one", tier: "basic", icon: "files", acceptedFormats: ["application/pdf"], outputFormat: "pdf" },
  { id: "split_pdf", name: "Split PDF", description: "Split a PDF into separate pages or ranges", tier: "basic", icon: "scissors", acceptedFormats: ["application/pdf"], outputFormat: "pdf" },
  { id: "compress_pdf", name: "Compress PDF", description: "Reduce PDF file size without losing quality", tier: "basic", icon: "archive", acceptedFormats: ["application/pdf"], outputFormat: "pdf" },
  { id: "rotate_pdf", name: "Rotate PDF", description: "Rotate PDF pages to any angle", tier: "basic", icon: "rotate-cw", acceptedFormats: ["application/pdf"], outputFormat: "pdf" },
  { id: "images_to_pdf", name: "Images to PDF", description: "Convert JPG, PNG images into a PDF", tier: "basic", icon: "image", acceptedFormats: ["image/jpeg", "image/png", "image/webp"], outputFormat: "pdf" },
  { id: "pdf_to_images", name: "PDF to Images", description: "Convert PDF pages to JPG or PNG images", tier: "basic", icon: "image", acceptedFormats: ["application/pdf"], outputFormat: "zip" },
  { id: "add_watermark", name: "Add Watermark", description: "Add text or image watermark to your PDF", tier: "basic", icon: "droplets", acceptedFormats: ["application/pdf"], outputFormat: "pdf" },
  { id: "add_page_numbers", name: "Add Page Numbers", description: "Automatically add page numbers to PDF", tier: "basic", icon: "hash", acceptedFormats: ["application/pdf"], outputFormat: "pdf" },
  { id: "reorder_pages", name: "Reorder Pages", description: "Drag and drop to reorder PDF pages", tier: "basic", icon: "move", acceptedFormats: ["application/pdf"], outputFormat: "pdf" },
  // Mid - 1 ad or ₹29
  { id: "pdf_to_word", name: "PDF to Word", description: "Convert PDF to editable Word document", tier: "mid", icon: "file-text", acceptedFormats: ["application/pdf"], outputFormat: "docx" },
  { id: "word_to_pdf", name: "Word to PDF", description: "Convert Word documents to PDF", tier: "mid", icon: "file-type", acceptedFormats: ["application/vnd.openxmlformats-officedocument.wordprocessingml.document"], outputFormat: "pdf" },
  { id: "pdf_to_excel", name: "PDF to Excel", description: "Extract tables from PDF to Excel", tier: "mid", icon: "table", acceptedFormats: ["application/pdf"], outputFormat: "xlsx" },
  { id: "excel_to_pdf", name: "Excel to PDF", description: "Convert Excel spreadsheets to PDF", tier: "mid", icon: "table-2", acceptedFormats: ["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"], outputFormat: "pdf" },
  { id: "pdf_to_ppt", name: "PDF to PPT", description: "Convert PDF slides to PowerPoint", tier: "mid", icon: "presentation", acceptedFormats: ["application/pdf"], outputFormat: "pptx" },
  { id: "unlock_pdf", name: "Unlock PDF", description: "Remove password protection from PDF", tier: "mid", icon: "unlock", acceptedFormats: ["application/pdf"], outputFormat: "pdf" },
  { id: "protect_pdf", name: "Protect PDF", description: "Add password protection to your PDF", tier: "mid", icon: "lock", acceptedFormats: ["application/pdf"], outputFormat: "pdf" },
  { id: "sign_pdf", name: "Sign PDF", description: "Add digital signature to your PDF", tier: "mid", icon: "pen-line", acceptedFormats: ["application/pdf"], outputFormat: "pdf" },
  { id: "edit_pdf", name: "Edit PDF Text", description: "Edit text and images in your PDF", tier: "mid", icon: "pencil", acceptedFormats: ["application/pdf"], outputFormat: "pdf" },
  { id: "fill_forms", name: "Fill PDF Forms", description: "Fill out PDF forms easily online", tier: "mid", icon: "form-input", acceptedFormats: ["application/pdf"], outputFormat: "pdf" },
  // AI - 3 ads or ₹29
  { id: "chat_pdf", name: "Chat with PDF", description: "Ask questions about your PDF using AI", tier: "ai", icon: "message-circle", acceptedFormats: ["application/pdf"], outputFormat: "txt" },
  { id: "summarize_pdf", name: "Summarize PDF", description: "Get an AI-generated summary of your PDF", tier: "ai", icon: "file-search", acceptedFormats: ["application/pdf"], outputFormat: "txt" },
  { id: "translate_pdf", name: "Translate PDF", description: "Translate your PDF to any language", tier: "ai", icon: "languages", acceptedFormats: ["application/pdf"], outputFormat: "pdf" },
  { id: "ai_ocr", name: "AI OCR", description: "Extract text from scanned PDFs using AI", tier: "ai", icon: "scan-text", acceptedFormats: ["application/pdf", "image/jpeg", "image/png"], outputFormat: "txt" },
  { id: "extract_data", name: "Extract Data", description: "Extract structured data from PDFs with AI", tier: "ai", icon: "database", acceptedFormats: ["application/pdf"], outputFormat: "json" },
  { id: "compare_pdfs", name: "Compare PDFs", description: "Compare two PDFs and highlight differences", tier: "ai", icon: "git-compare", acceptedFormats: ["application/pdf"], outputFormat: "pdf" },
];

// GET /api/tools
router.get("/tools", (_req, res) => {
  res.json(TOOLS);
});

// GET /api/tools/:toolId
router.get("/tools/:toolId", (req, res) => {
  const { toolId } = req.params;
  const tool = TOOLS.find((t) => t.id === toolId);
  if (!tool) {
    res.status(404).json({ error: "Tool not found" });
    return;
  }
  res.json(tool);
});

export default router;
