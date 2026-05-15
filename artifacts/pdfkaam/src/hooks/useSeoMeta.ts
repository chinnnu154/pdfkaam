import { useEffect } from "react";

interface SeoMeta {
  title: string;
  description?: string;
}

const BASE = "PDFKaam";

export function useSeoMeta({ title, description }: SeoMeta) {
  useEffect(() => {
    const prev = document.title;
    document.title = title ? `${title} — ${BASE}` : BASE;

    const prevDesc = document
      .querySelector('meta[name="description"]')
      ?.getAttribute("content");

    if (description) {
      const el = document.querySelector('meta[name="description"]');
      if (el) el.setAttribute("content", description);
    }

    return () => {
      document.title = prev;
      if (prevDesc) {
        const el = document.querySelector('meta[name="description"]');
        if (el) el.setAttribute("content", prevDesc);
      }
    };
  }, [title, description]);
}
