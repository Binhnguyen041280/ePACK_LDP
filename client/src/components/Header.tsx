import { Button } from "@/components/ui/button";
import { Menu, X, Globe } from "lucide-react";
import { useState, useContext } from "react";
import { LanguageContext } from "@/contexts/LanguageContext";
import { translations } from "@/lib/i18n";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { language, setLanguage } = useContext(LanguageContext);
  const t = translations[language];

  const navItems = [
    { label: t.header.home, href: "#home" },
    { label: t.header.features, href: "#features" },
    { label: t.header.comparison, href: "#comparison" },
    { label: t.header.pricing, href: "#pricing" },
    { label: t.header.contact, href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary/70 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">e</span>
          </div>
          <span className="font-bold text-xl text-foreground">ePACK</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Language Toggle & CTA Button */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={() => setLanguage(language === "vi" ? "en" : "vi")}
            className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-accent transition-colors text-sm font-medium"
          >
            <Globe className="w-4 h-4" />
            {language === "vi" ? "EN" : "VI"}
          </button>
          <Button className="bg-primary hover:bg-primary/90">
            {t.header.freeTrialBtn}
          </Button>
        </div>

        {/* Mobile Language Toggle & Menu Button */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={() => setLanguage(language === "vi" ? "en" : "vi")}
            className="flex items-center gap-1 px-2 py-2 rounded-lg hover:bg-accent transition-colors text-sm"
          >
            <Globe className="w-4 h-4" />
            {language === "vi" ? "EN" : "VI"}
          </button>
          <button
            className="p-2 hover:bg-accent rounded-lg transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-border">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-4">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <Button className="w-full bg-primary hover:bg-primary/90 mt-2">
              {t.header.freeTrialBtn}
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
