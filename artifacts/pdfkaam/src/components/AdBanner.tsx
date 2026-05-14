import { useEffect, useRef } from "react";

type AdSize = "leaderboard" | "rectangle" | "mobile_banner";

interface AdBannerProps {
  size: AdSize;
  slot?: string;
  className?: string;
}

const adDimensions: Record<AdSize, { width: number; height: number; label: string }> = {
  leaderboard:   { width: 728, height: 90,  label: "728×90"  },
  rectangle:     { width: 300, height: 250, label: "300×250" },
  mobile_banner: { width: 320, height: 100, label: "320×100" },
};

const ADSENSE_ID = import.meta.env.VITE_ADSENSE_ID as string | undefined;
const isProd = !!ADSENSE_ID;

export function AdBanner({ size, slot = "YOUR_AD_SLOT_ID", className = "" }: AdBannerProps) {
  const insRef = useRef<HTMLModElement>(null);
  const pushed = useRef(false);
  const { width, height, label } = adDimensions[size];

  useEffect(() => {
    if (!isProd || pushed.current || !insRef.current) return;
    try {
      pushed.current = true;
      const w = window as unknown as { adsbygoogle?: unknown[] };
      (w.adsbygoogle = w.adsbygoogle || []).push({});
    } catch {
      // AdSense not loaded — ignore in dev
    }
  }, []);

  // Development placeholder — clean grey box
  if (!isProd) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-muted/50 border border-dashed border-muted-foreground/20 rounded-lg ${className}`}
        style={{ width: "100%", maxWidth: width, height, margin: "0 auto" }}
        data-testid="ad-banner-placeholder"
      >
        <p className="text-[10px] text-muted-foreground/50 font-mono tracking-wide">
          AD SLOT · {label}
        </p>
      </div>
    );
  }

  // Production — real AdSense
  return (
    <div className={`overflow-hidden ${className}`} style={{ maxWidth: width, margin: "0 auto" }}>
      <p className="text-[10px] text-muted-foreground/50 text-center mb-1">Advertisement</p>
      <ins
        ref={insRef}
        className="adsbygoogle"
        style={{ display: "block", width, height }}
        data-ad-client={ADSENSE_ID}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
