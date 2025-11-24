import { useContext } from "react";
import { LanguageContext } from "@/contexts/LanguageContext";
import { translations } from "@/lib/i18n";
import {
  Video,
  Zap,
  Wifi,
  Lightbulb,
  BarChart3,
  Expand,
} from "lucide-react";

export default function FeaturesSection() {
  const { language } = useContext(LanguageContext);
  const t = translations[language];

  const features = [
    {
      icon: Video,
      title: language === "vi" ? "Batch Video Processing" : "Batch Video Processing",
      description:
        language === "vi"
          ? "Camera quay liên tục (30fps), xử lý batch cuối ca, không cần feedback realtime"
          : "Continuous recording (30fps), end-of-shift processing, no real-time feedback needed",
    },
    {
      icon: Lightbulb,
      title: language === "vi" ? "AI Phát Hiện Lỗi" : "AI Error Detection",
      description:
        language === "vi"
          ? "Phát hiện QR mờ, nhận diện sản phẩm thiếu, cảnh báo gian lận"
          : "Detect blurry QR codes, identify missing products, fraud alerts",
    },
    {
      icon: Wifi,
      title: language === "vi" ? "Offline-First" : "Offline-First",
      description:
        language === "vi"
          ? "Quay local, upload batch. Làm được khi mất mạng. Uptime 99.9%"
          : "Local recording, batch upload. Works offline. 99.9% uptime",
    },
    {
      icon: Zap,
      title: language === "vi" ? "Multi-Pass QR Detection" : "Multi-Pass QR Detection",
      description:
        language === "vi"
          ? "3 lần xử lý: Tìm QR, nhận diện sản phẩm, phát hiện lỗi. Accuracy 99.9%"
          : "3-pass processing: Find QR, identify products, detect errors. 99.9% accuracy",
    },
    {
      icon: BarChart3,
      title: language === "vi" ? "Dashboard Realtime" : "Real-time Dashboard",
      description:
        language === "vi"
          ? "Hiển thị số đơn đã detect, thống kê năng suất, cảnh báo lỗi"
          : "Show detected orders, productivity stats, error alerts",
    },
    {
      icon: Expand,
      title: language === "vi" ? "Scalability" : "Scalability",
      description:
        language === "vi"
          ? "Thêm camera → Quay luôn. Batch process tự nhận. Setup chỉ 5 phút"
          : "Add camera → Auto recording. Batch process auto-detects. 5-min setup",
    },
  ];

  return (
    <section id="features" className="py-20 md:py-32 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {t.solution.benefits}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t.solution.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
