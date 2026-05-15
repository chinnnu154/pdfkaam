import { Link } from "wouter";
import { FileText, ShieldCheck } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-muted/30 pt-12 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <FileText className="w-6 h-6 text-primary" />
              <span className="font-bold text-xl tracking-tight text-foreground">
                PDF<span className="text-primary">Kaam</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-sm max-w-sm mb-4">
              India's most user-friendly PDF tool. Edit, convert, merge,
              compress, and chat with PDFs instantly. Built for everyday Indians.
            </p>

            <div className="flex items-start gap-2 bg-muted rounded-lg p-3 text-xs text-muted-foreground max-w-sm">
              <ShieldCheck className="w-4 h-4 flex-shrink-0 mt-0.5 text-green-600" />
              <p>
                <span className="font-medium text-foreground">Guest users:</span>{" "}
                All your files are automatically deleted when you close this tab.{" "}
                <Link href="/signup" className="text-primary hover:underline font-medium">
                  Sign up free
                </Link>{" "}
                to keep your files for 30 days.
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Product</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <Link href="/tools" className="hover:text-foreground transition-colors">All Tools</Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-foreground transition-colors">Pricing</Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-foreground transition-colors">Login</Link>
              </li>
              <li>
                <Link href="/signup" className="hover:text-foreground transition-colors">Sign Up Free</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Legal</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <Link href="/privacy" className="hover:text-foreground transition-colors">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-foreground transition-colors">Terms of Service</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-foreground transition-colors">Contact Us</Link>
              </li>
              <li>
                <a href="mailto:support@pdfkaam.in" className="hover:text-foreground transition-colors">
                  support@pdfkaam.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} PDFKaam. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <Link href="/privacy" className="hover:text-foreground transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-foreground transition-colors">Terms</Link>
            <span>Made with ❤️ in India 🇮🇳</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
