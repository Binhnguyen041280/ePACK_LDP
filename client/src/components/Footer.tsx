import { useContext, useState } from "react";
import { LanguageContext } from "@/contexts/LanguageContext";
import { translations } from "@/lib/i18n";
import { Facebook, Instagram, Linkedin, Youtube, Mail, Phone, MapPin, MessageCircle, X } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

function ZaloContact() {
  const [showQR, setShowQR] = useState(false);

  return (
    <>
      <button
        onClick={() => setShowQR(true)}
        className="flex items-center gap-2 text-sm hover:text-white transition-colors"
      >
        <MessageCircle className="w-4 h-4 text-primary flex-shrink-0" />
        <span>Zalo: Binhnguyen</span>
      </button>

      <Dialog open={showQR} onOpenChange={setShowQR}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Quét QR để liên hệ Zalo</DialogTitle>
          </DialogHeader>
          <div className="flex justify-center">
            <img
              src="/images/zalo-qr.jpg"
              alt="Zalo QR Code"
              className="w-full max-w-xs rounded-lg"
            />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

export default function Footer() {
  const { language } = useContext(LanguageContext);
  const t = translations[language];

  const footerLinks = {
    company: [
      { label: t.footer.home, href: "#home" },
      { label: t.footer.features, href: "#features" },
      { label: t.footer.pricing, href: "#pricing" },
      { label: t.footer.blog, href: "#blog" },
    ],
    support: [
      { label: t.footer.contact, href: "#contact" },
      { label: language === "vi" ? "Hỗ Trợ" : "Support", href: "#support" },
      { label: language === "vi" ? "Tài Liệu" : "Documentation", href: "#docs" },
      { label: language === "vi" ? "FAQ" : "FAQ", href: "#faq" },
    ],
    legal: [
      { label: t.footer.privacy, href: "/privacy-policy" },
      { label: t.footer.terms, href: "/terms-of-service" },
    ],
  };

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Youtube, href: "#", label: "YouTube" },
  ];

  return (
    <footer className="bg-gray-900 text-gray-300 py-16">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary/70 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">e</span>
              </div>
              <span className="font-bold text-xl text-white">ePACK</span>
            </div>
            <p className="text-sm text-gray-400">
              {language === "vi"
                ? "Giải pháp giám sát đóng gói thông minh cho seller"
                : "Smart packing monitoring solution for sellers"}
            </p>
          </div>

          {/* Contact */}
          <div className="mt-6 md:mt-0">
            <div className="space-y-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                  <a href="mailto:binhnguyen041280@gmail.com" className="hover:text-white transition-colors">
                    binhnguyen041280@gmail.com
                  </a>
                </div>
                <div className="flex items-center gap-2 text-sm ml-6">
                  <a href="mailto:alanngaongo@gmail.com" className="hover:text-white transition-colors">
                    alanngaongo@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Facebook className="w-4 h-4 text-primary flex-shrink-0" />
                <a href="https://www.facebook.com/binh.nguyen.5872" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  Binh Nguyen
                </a>
              </div>
              <ZaloContact />
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
            {/* Legal Links */}
            <div className="flex gap-6 text-sm">
              {footerLinks.legal.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center justify-between">
            <p className="text-sm text-gray-400 mb-4 md:mb-0">
              {t.footer.copyright}
            </p>
            <p className="text-sm text-gray-400">
              {language === "vi"
                ? "Được xây dựng bằng ❤️ cho các seller Việt Nam"
                : "Built with ❤️ for sellers worldwide"}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
