import { useEffect } from "react";

const GA_ID = import.meta.env.VITE_GA_ID as string | undefined;
const ADSENSE_ID = import.meta.env.VITE_ADSENSE_ID as string | undefined;

/**
 * Mounts Google Analytics and AdSense scripts once when the app loads.
 * Drop this component anywhere high in the tree (e.g. App.tsx).
 * Scripts are only injected when the respective env vars are set.
 */
export function Analytics() {
  useEffect(() => {
    // Google Analytics
    if (GA_ID && !document.getElementById("ga-script")) {
      const script1 = document.createElement("script");
      script1.id = "ga-script";
      script1.async = true;
      script1.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
      document.head.appendChild(script1);

      const script2 = document.createElement("script");
      script2.id = "ga-init";
      script2.innerHTML = `
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', '${GA_ID}');
      `;
      document.head.appendChild(script2);
    }

    // Google AdSense
    if (ADSENSE_ID && !document.getElementById("adsense-script")) {
      const script = document.createElement("script");
      script.id = "adsense-script";
      script.async = true;
      script.crossOrigin = "anonymous";
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_ID}`;
      document.head.appendChild(script);
    }
  }, []);

  return null;
}
