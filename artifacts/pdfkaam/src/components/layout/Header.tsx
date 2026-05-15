import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { LanguageSelector } from "../LanguageSelector";
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Avatar, AvatarFallback } from "../ui/avatar";
import {
  FileText,
  LayoutDashboard,
  LogOut,
  ChevronDown,
  Menu,
  X,
  Wrench,
  Tag,
  Sun,
  Moon,
} from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import { useTheme } from "../../hooks/useTheme";
import { useToast } from "../../hooks/use-toast";

export function Header() {
  const { user, isLoggedIn, loading, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { toast } = useToast();
  const [, navigate] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const handleLogout = async () => {
    await logout();
    toast({ title: "Logged out", description: "See you next time!" });
    navigate("/");
  };

  const initials = user?.name
    ? user.name.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2)
    : "U";

  const ThemeToggle = ({ className = "" }: { className?: string }) => (
    <button
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
      className={`p-2 rounded-lg hover:bg-muted transition-colors min-w-[36px] min-h-[36px] flex items-center justify-center ${className}`}
    >
      {theme === "dark"
        ? <Sun className="w-4 h-4 text-yellow-400" />
        : <Moon className="w-4 h-4 text-muted-foreground" />}
    </button>
  );

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="bg-primary/10 p-2 rounded-lg">
              <FileText className="w-5 h-5 text-primary" />
            </div>
            <span className="font-bold text-xl tracking-tight text-foreground">
              PDF<span className="text-primary">Kaam</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <Link href="/tools" className="hover:text-foreground transition-colors">Tools</Link>
            <Link href="/pricing" className="hover:text-foreground transition-colors">Pricing</Link>
          </nav>

          {/* Right section */}
          <div className="flex items-center gap-1 sm:gap-2">
            {/* Dark mode toggle — always visible */}
            <ThemeToggle />

            <div className="hidden sm:block">
              <LanguageSelector />
            </div>

            {/* Auth area — desktop */}
            <div className="hidden sm:flex items-center gap-2">
              {loading ? (
                <div className="h-9 w-24 bg-muted animate-pulse rounded-md" />
              ) : isLoggedIn && user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="flex items-center gap-2 px-2 h-9 min-h-[36px]">
                      <Avatar className="w-7 h-7">
                        <AvatarFallback className="text-xs bg-primary/10 text-primary font-semibold">
                          {initials}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm font-medium max-w-[120px] truncate">{user.name}</span>
                      <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-52">
                    <div className="px-3 py-2">
                      <p className="text-sm font-semibold truncate">{user.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/dashboard" className="flex items-center gap-2 cursor-pointer">
                        <LayoutDashboard className="w-4 h-4" />
                        Dashboard
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      className="text-destructive focus:text-destructive flex items-center gap-2 cursor-pointer"
                      onClick={handleLogout}
                    >
                      <LogOut className="w-4 h-4" />
                      Log out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <>
                  <Link href="/login" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                    Login
                  </Link>
                  <Link href="/signup">
                    <Button size="sm" className="font-semibold min-h-[36px]">Sign Up Free</Button>
                  </Link>
                </>
              )}
            </div>

            {/* Hamburger — mobile */}
            <button
              className="sm:hidden p-2 rounded-md hover:bg-muted transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile slide-down menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 sm:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileOpen(false)} />
          <nav className="absolute top-16 left-0 right-0 bg-background border-b shadow-xl">
            <div className="container mx-auto px-4 py-4 space-y-1">
              <Link href="/tools" className="flex items-center gap-3 px-3 py-3.5 rounded-lg hover:bg-muted text-sm font-medium min-h-[44px]">
                <Wrench className="w-4 h-4 text-muted-foreground" /> Tools
              </Link>
              <Link href="/pricing" className="flex items-center gap-3 px-3 py-3.5 rounded-lg hover:bg-muted text-sm font-medium min-h-[44px]">
                <Tag className="w-4 h-4 text-muted-foreground" /> Pricing
              </Link>

              <div className="border-t my-3" />

              {loading ? (
                <div className="h-11 bg-muted animate-pulse rounded-lg" />
              ) : isLoggedIn && user ? (
                <>
                  <div className="px-3 py-2">
                    <p className="text-sm font-semibold">{user.name}</p>
                    <p className="text-xs text-muted-foreground">{user.email}</p>
                  </div>
                  <Link href="/dashboard" className="flex items-center gap-3 px-3 py-3.5 rounded-lg hover:bg-muted text-sm font-medium min-h-[44px]">
                    <LayoutDashboard className="w-4 h-4 text-muted-foreground" /> Dashboard
                  </Link>
                  <button
                    className="flex items-center gap-3 px-3 py-3.5 rounded-lg hover:bg-muted text-sm font-medium text-destructive w-full min-h-[44px]"
                    onClick={handleLogout}
                  >
                    <LogOut className="w-4 h-4" /> Log out
                  </button>
                </>
              ) : (
                <div className="flex flex-col gap-2 pt-1">
                  <Link href="/login">
                    <Button variant="outline" className="w-full min-h-[44px]">Login</Button>
                  </Link>
                  <Link href="/signup">
                    <Button className="w-full min-h-[44px] font-semibold">Sign Up Free</Button>
                  </Link>
                </div>
              )}

              <div className="border-t pt-3 mt-3 flex items-center justify-between">
                <LanguageSelector />
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <ThemeToggle />
                  <span>{theme === "dark" ? "Dark" : "Light"} mode</span>
                </div>
              </div>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
