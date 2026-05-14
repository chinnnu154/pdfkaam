import React from "react";
import { Link } from "wouter";
import { LanguageSelector } from "../LanguageSelector";
import { Button } from "../ui/button";
import { FileText } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="bg-primary/10 p-2 rounded-lg">
            <FileText className="w-6 h-6 text-primary" />
          </div>
          <span className="font-bold text-xl tracking-tight text-foreground">
            PDF<span className="text-primary">Kaam</span>
          </span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
          <Link href="/tools" className="hover:text-foreground transition-colors">Tools</Link>
          <Link href="/pricing" className="hover:text-foreground transition-colors">Pricing</Link>
        </nav>

        <div className="flex items-center gap-3">
          <LanguageSelector />
          <div className="hidden sm:flex items-center gap-2">
            <Link href="/login" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Login
            </Link>
            <Link href="/signup">
              <Button size="sm" className="font-semibold">Sign Up Free</Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
