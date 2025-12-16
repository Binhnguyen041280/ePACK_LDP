import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";
import { useContext, useState } from "react";
import { LanguageContext } from "@/contexts/LanguageContext";
import { translations } from "@/lib/i18n";
import VideoModal from "./VideoModal";

export default function HeroSection() {
  const { language } = useContext(LanguageContext);
  const t = translations[language];
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  // Demo video URL - ePACK Vietnamese version
  const demoVideoUrl = "https://youtu.be/Gnwyh4w237U";

  return (
    <section id="home" className="relative overflow-hidden bg-white py-20 md:py-32">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-primary/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-secondary/10 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              {language === "vi" ? (
                <>
                  ePACK - Đóng Hàng{" "}
                  <span className="text-primary">Thả Ga</span>, Không lo về{" "}
                  <span className="text-secondary">giá</span>
                </>
              ) : (
                <>
                  ePACK - Pack{" "}
                  <span className="text-primary">Freely</span>, Listen{" "}
                  <span className="text-secondary">Happily</span>
                </>
              )}
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              <span className="text-primary font-semibold">Chỉ 1k/ngày: </span>
              {t.hero.subheadline}
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 py-6">
              <div className="space-y-1">
                <div className="text-2xl md:text-3xl font-bold text-primary">
                  {t.hero.stat1Value}
                </div>
                <p className="text-sm text-muted-foreground">
                  {t.hero.stat1Label}
                </p>
              </div>
              <div className="space-y-1">
                <div className="text-2xl md:text-3xl font-bold text-secondary">
                  {t.hero.stat2Value}
                </div>
                <p className="text-sm text-muted-foreground">
                  {t.hero.stat2Label}
                </p>
              </div>
              <div className="space-y-1">
                <div className="text-2xl md:text-3xl font-bold text-accent">
                  {t.hero.stat3Value}
                </div>
                <p className="text-sm text-muted-foreground">
                  {t.hero.stat3Label}
                </p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white">
                {t.hero.ctaPrimary}
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary text-primary hover:bg-primary/5 hidden"
                onClick={() => setIsVideoOpen(true)}
              >
                <Play className="w-4 h-4 mr-2" />
                {t.hero.ctaSecondary}
              </Button>
            </div>

            {/* Trust Badge */}
            <p className="text-sm text-muted-foreground pt-4">
              {t.hero.trustBadge}
            </p>
          </div>

          {/* Right Visual - Demo Pricing Background with Video Overlay */}
          <button
            onClick={() => setIsVideoOpen(true)}
            className="relative rounded-2xl shadow-2xl overflow-hidden group cursor-pointer transition-transform hover:scale-105 w-full"
            style={{
              backgroundImage: "url('/demo-pricing.png')",
              backgroundSize: "contain",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
              aspectRatio: "16 / 9",
            }}
          >
            {/* Overlay with Play Icon and Text */}
            <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center group-hover:bg-black/40 transition-colors">
              <div className="w-20 h-20 bg-white/90 rounded-full flex items-center justify-center group-hover:bg-white transition-colors shadow-lg">
                <Play className="w-10 h-10 text-primary fill-primary" />
              </div>
              <p className="text-white font-semibold text-lg mt-4 text-center">
                {language === "vi" ? "Video giới thiệu" : "Introduction Video"}
              </p>
            </div>
          </button>
        </div>
      </div>

      {/* Video Modal */}
      <VideoModal
        isOpen={isVideoOpen}
        onClose={() => setIsVideoOpen(false)}
        videoUrl={demoVideoUrl}
        title={language === "vi" ? "Demo Video ePACK" : "ePACK Demo Video"}
      />
    </section>
  );
}
