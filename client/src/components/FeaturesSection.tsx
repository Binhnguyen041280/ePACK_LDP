import { useContext } from "react";
import { LanguageContext } from "@/contexts/LanguageContext";
import { translations } from "@/lib/i18n";
import {
  Video,
  QrCode,
  HardDrive,
  Plus,
} from "lucide-react";

export default function FeaturesSection() {
  const { language } = useContext(LanguageContext);
  const t = translations[language];
  const f = t.features;

  const features = [
    {
      icon: Video,
      title: f.feature1Title,
      description: f.feature1Desc,
      benefit: f.feature1Benefit,
    },
    {
      icon: QrCode,
      title: f.feature2Title,
      description: f.feature2Desc,
      benefit: f.feature2Benefit,
    },
    {
      icon: HardDrive,
      title: f.feature3Title,
      description: f.feature3Desc,
      benefit: f.feature3Benefit,
    },
    {
      icon: Plus,
      title: f.feature4Title,
      description: f.feature4Desc,
      benefit: f.feature4Benefit,
    },
  ];

  return (
    <section id="features" className="py-20 md:py-32 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {language === "vi" ? "Tính Năng Chính" : "Key Features"}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t.solution.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-shadow border border-border"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/70 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  {feature.description}
                </p>
                {feature.benefit && (
                  <div className="pt-4 border-t border-border">
                    <p className="text-sm font-semibold text-primary">
                      ✨ {feature.benefit}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
