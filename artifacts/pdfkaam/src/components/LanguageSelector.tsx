import React from "react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { Button } from "./ui/button";
import { Globe } from "lucide-react";

const LANGUAGES = [
  { code: "en", name: "English", flag: "🇬🇧" },
  { code: "hi", name: "Hindi", flag: "🇮🇳" },
  { code: "bn", name: "Bengali", flag: "🇮🇳" },
  { code: "te", name: "Telugu", flag: "🇮🇳" },
  { code: "mr", name: "Marathi", flag: "🇮🇳" },
  { code: "ta", name: "Tamil", flag: "🇮🇳" },
  { code: "gu", name: "Gujarati", flag: "🇮🇳" },
  { code: "kn", name: "Kannada", flag: "🇮🇳" },
  { code: "ml", name: "Malayalam", flag: "🇮🇳" },
  { code: "pa", name: "Punjabi", flag: "🇮🇳" },
  { code: "or", name: "Odia", flag: "🇮🇳" }
];

export function LanguageSelector() {
  const [lang, setLang] = React.useState(LANGUAGES[0]);

  React.useEffect(() => {
    const saved = localStorage.getItem("app_lang");
    if (saved) {
      const found = LANGUAGES.find(l => l.code === saved);
      if (found) setLang(found);
    }
  }, []);

  const handleSelect = (language: typeof LANGUAGES[0]) => {
    setLang(language);
    localStorage.setItem("app_lang", language.code);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="gap-2 px-2 h-9">
          <Globe className="w-4 h-4 text-muted-foreground" />
          <span className="hidden sm:inline">{lang.flag} {lang.name}</span>
          <span className="sm:hidden">{lang.flag}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-40 max-h-[300px] overflow-y-auto">
        {LANGUAGES.map((l) => (
          <DropdownMenuItem 
            key={l.code} 
            onClick={() => handleSelect(l)}
            className="flex items-center gap-2 cursor-pointer"
          >
            <span>{l.flag}</span>
            <span>{l.name}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
