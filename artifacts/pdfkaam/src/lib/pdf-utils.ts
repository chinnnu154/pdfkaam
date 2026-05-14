import { PDFDocument, rgb, StandardFonts, degrees } from "pdf-lib";

// ─── helpers ────────────────────────────────────────────────────────────────

export function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

async function loadPDF(file: File): Promise<PDFDocument> {
  const bytes = await file.arrayBuffer();
  return PDFDocument.load(bytes);
}

function pdfBlob(bytes: Uint8Array): Blob {
  return new Blob([bytes], { type: "application/pdf" });
}

// ─── MERGE ──────────────────────────────────────────────────────────────────

export async function mergePDFs(files: File[]): Promise<Blob> {
  const merged = await PDFDocument.create();
  for (const file of files) {
    const doc = await loadPDF(file);
    const pages = await merged.copyPages(doc, doc.getPageIndices());
    pages.forEach((p) => merged.addPage(p));
  }
  return pdfBlob(await merged.save());
}

// ─── SPLIT ──────────────────────────────────────────────────────────────────

/** Returns an array of { name, blob } for each output PDF */
export async function splitPDFEveryPage(
  file: File,
): Promise<{ name: string; blob: Blob }[]> {
  const src = await loadPDF(file);
  const total = src.getPageCount();
  const results: { name: string; blob: Blob }[] = [];
  for (let i = 0; i < total; i++) {
    const out = await PDFDocument.create();
    const [page] = await out.copyPages(src, [i]);
    out.addPage(page);
    results.push({ name: `page_${i + 1}.pdf`, blob: pdfBlob(await out.save()) });
  }
  return results;
}

/** Parse a range string like "1-3, 5, 7-9" into 0-based page index arrays */
function parseRanges(rangeStr: string, maxPage: number): number[][] {
  return rangeStr
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .map((part) => {
      const [a, b] = part.split("-").map(Number);
      if (b !== undefined) {
        const start = Math.max(1, a) - 1;
        const end = Math.min(maxPage, b) - 1;
        return Array.from({ length: end - start + 1 }, (_, i) => start + i);
      }
      return [Math.max(1, a) - 1];
    });
}

export async function splitPDFByRanges(
  file: File,
  rangeStr: string,
): Promise<{ name: string; blob: Blob }[]> {
  const src = await loadPDF(file);
  const total = src.getPageCount();
  const groups = parseRanges(rangeStr, total);
  const results: { name: string; blob: Blob }[] = [];
  for (let i = 0; i < groups.length; i++) {
    const out = await PDFDocument.create();
    const pages = await out.copyPages(src, groups[i]);
    pages.forEach((p) => out.addPage(p));
    results.push({ name: `part_${i + 1}.pdf`, blob: pdfBlob(await out.save()) });
  }
  return results;
}

// ─── COMPRESS ───────────────────────────────────────────────────────────────

export async function compressPDF(file: File): Promise<Blob> {
  const src = await loadPDF(file);
  // pdf-lib saves with object streams which reduces size
  const bytes = await src.save({ useObjectStreams: true });
  return pdfBlob(bytes);
}

// ─── ROTATE ─────────────────────────────────────────────────────────────────

export async function rotatePDF(
  file: File,
  angle: 90 | 180 | 270,
  pageIndices?: number[], // undefined = all pages
): Promise<Blob> {
  const doc = await loadPDF(file);
  const indices = pageIndices ?? doc.getPageIndices();
  for (const i of indices) {
    const page = doc.getPage(i);
    const current = page.getRotation().angle;
    page.setRotation(degrees((current + angle) % 360));
  }
  return pdfBlob(await doc.save());
}

// ─── IMAGES TO PDF ───────────────────────────────────────────────────────────

export async function imagesToPDF(
  files: File[],
  fitToPage: boolean = false,
): Promise<Blob> {
  const doc = await PDFDocument.create();
  for (const file of files) {
    const bytes = await file.arrayBuffer();
    let img;
    if (file.type === "image/png") {
      img = await doc.embedPng(bytes);
    } else {
      img = await doc.embedJpg(bytes);
    }

    let { width, height } = img;
    if (fitToPage) {
      // A4 at 72 dpi
      const A4W = 595;
      const A4H = 842;
      const scale = Math.min(A4W / width, A4H / height, 1);
      width = width * scale;
      height = height * scale;
      const page = doc.addPage([A4W, A4H]);
      page.drawImage(img, {
        x: (A4W - width) / 2,
        y: (A4H - height) / 2,
        width,
        height,
      });
    } else {
      const page = doc.addPage([width, height]);
      page.drawImage(img, { x: 0, y: 0, width, height });
    }
  }
  return pdfBlob(await doc.save());
}

// ─── WATERMARK ───────────────────────────────────────────────────────────────

export async function addWatermark(
  file: File,
  text: string,
  opts: { opacity?: number; fontSize?: number; angle?: number } = {},
): Promise<Blob> {
  const doc = await loadPDF(file);
  const font = await doc.embedFont(StandardFonts.HelveticaBold);
  const { opacity = 0.25, fontSize = 48, angle = 45 } = opts;

  for (const page of doc.getPages()) {
    const { width, height } = page.getSize();
    page.drawText(text, {
      x: width / 2 - (text.length * fontSize * 0.3) / 2,
      y: height / 2,
      font,
      size: fontSize,
      color: rgb(0.5, 0.5, 0.5),
      opacity,
      rotate: degrees(angle),
    });
  }
  return pdfBlob(await doc.save());
}

// ─── ADD PAGE NUMBERS ────────────────────────────────────────────────────────

export async function addPageNumbers(
  file: File,
  opts: {
    position?: "bottom-center" | "bottom-left" | "bottom-right";
    startNumber?: number;
    format?: "1" | "Page 1" | "1 of N";
  } = {},
): Promise<Blob> {
  const doc = await loadPDF(file);
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const { position = "bottom-center", startNumber = 1, format = "Page 1" } =
    opts;
  const total = doc.getPageCount();

  doc.getPages().forEach((page, i) => {
    const { width } = page.getSize();
    const n = startNumber + i;
    let label = "";
    if (format === "1") label = String(n);
    else if (format === "Page 1") label = `Page ${n}`;
    else label = `${n} of ${total}`;

    const textWidth = font.widthOfTextAtSize(label, 11);
    let x = width / 2 - textWidth / 2;
    if (position === "bottom-left") x = 36;
    if (position === "bottom-right") x = width - textWidth - 36;

    page.drawText(label, { x, y: 20, size: 11, font, color: rgb(0.3, 0.3, 0.3) });
  });

  return pdfBlob(await doc.save());
}

// ─── PDF METADATA ────────────────────────────────────────────────────────────

export async function getPDFPageCount(file: File): Promise<number> {
  const doc = await loadPDF(file);
  return doc.getPageCount();
}
