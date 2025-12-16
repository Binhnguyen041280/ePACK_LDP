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

  // Demo video URL - Replace with your actual YouTube/Vimeo URL
  const demoVideoUrl = "https://www.youtube.com/watch?v=dQw4w9WgXcQ";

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

          {/* Right Visual - Clickable Video Thumbnail */}
          <div className="relative h-96 md:h-full min-h-96">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/10 to-accent/20 rounded-2xl" />
            <button
              onClick={() => setIsVideoOpen(true)}
              className="absolute inset-4 bg-white rounded-xl shadow-2xl flex items-center justify-center hover:shadow-3xl transition-shadow cursor-pointer group"
            >
              <div className="text-center space-y-4">
                <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-full mx-auto flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Play className="w-10 h-10 text-white fill-white" />
                </div>
                <p className="text-muted-foreground font-medium">
                  {t.hero.demoText}
                </p>
                <p className="text-sm text-muted-foreground">
                  {t.hero.demoSubtext}
                </p>
              </div>
            </button>
          </div>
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
