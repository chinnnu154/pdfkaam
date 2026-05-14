import React, { useState, useEffect } from "react";
import { AlertCircle, X } from "lucide-react";
import { Link } from "wouter";
import { Button } from "./ui/button";

export function SessionWarning() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const warned = localStorage.getItem("warned_about_data_deletion");
    if (!warned) {
      setShow(true);
    }
  }, []);

  if (!show) return null;

  const handleDismiss = () => {
    localStorage.setItem("warned_about_data_deletion", "true");
    setShow(false);
  };

  return (
    <div className="bg-amber-100 dark:bg-amber-900/30 text-amber-900 dark:text-amber-200 px-4 py-3 relative border-b border-amber-200 dark:border-amber-900/50">
      <div className="container mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pr-8">
        <div className="flex items-start sm:items-center gap-2 text-sm font-medium">
          <AlertCircle className="w-4 h-4 mt-0.5 sm:mt-0 flex-shrink-0" />
          <span>
            You are browsing as a guest. Files you process will be permanently deleted when you leave this page.
          </span>
        </div>
        <div className="flex items-center gap-2 ml-6 sm:ml-0">
          <Link href="/signup">
            <Button size="sm" variant="default" className="bg-amber-600 hover:bg-amber-700 text-white h-8 text-xs px-3">
              Sign Up Free
            </Button>
          </Link>
          <Button size="sm" variant="outline" onClick={handleDismiss} className="h-8 text-xs px-3 border-amber-300 bg-transparent hover:bg-amber-200 text-amber-900">
            Continue as Guest
          </Button>
        </div>
      </div>
      <button 
        onClick={handleDismiss}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-amber-200 rounded-md transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
