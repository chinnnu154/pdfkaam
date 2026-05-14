import { useState, useEffect } from "react";
import { AlertTriangle, X } from "lucide-react";
import { Link } from "wouter";
import { Button } from "./ui/button";

export function SessionWarning() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Show banner fresh in every new browser session, but hide if dismissed this session
    const warnedThisSession = sessionStorage.getItem("guest_warned");
    if (!warnedThisSession) {
      setShow(true);
    }
  }, []);

  if (!show) return null;

  const handleDismiss = () => {
    sessionStorage.setItem("guest_warned", "true");
    setShow(false);
  };

  return (
    <div
      className="relative z-50 bg-amber-50 border-b border-amber-300 px-4 py-3"
      data-testid="guest-warning-banner"
    >
      <div className="container mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pr-8">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-amber-900 leading-snug">
            <span className="font-semibold">You're browsing as a guest.</span>{" "}
            Any files you upload or process will be permanently deleted when you
            close this tab or leave the website. We are not responsible for any
            data loss for guest users.
          </p>
        </div>

        <div className="flex items-center gap-2 ml-8 sm:ml-0 flex-shrink-0">
          <Link href="/signup">
            <Button
              size="sm"
              className="bg-amber-600 hover:bg-amber-700 text-white h-8 text-xs px-3 whitespace-nowrap"
              data-testid="banner-signup-btn"
            >
              Sign Up Free — Save Your Files
            </Button>
          </Link>
          <Button
            size="sm"
            variant="outline"
            onClick={handleDismiss}
            className="h-8 text-xs px-3 border-amber-400 bg-transparent hover:bg-amber-100 text-amber-900 whitespace-nowrap"
            data-testid="banner-continue-guest-btn"
          >
            I Understand, Continue as Guest
          </Button>
        </div>
      </div>

      <button
        onClick={handleDismiss}
        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-amber-200 rounded transition-colors"
        aria-label="Dismiss warning"
        data-testid="banner-dismiss-btn"
      >
        <X className="w-4 h-4 text-amber-700" />
      </button>
    </div>
  );
}
