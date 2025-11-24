import { useContext } from "react";
import { LanguageContext } from "@/contexts/LanguageContext";
import { translations } from "@/lib/i18n";
import {
  Video,
  Zap,
  Wifi,
  Lightbulb,
  Expand,
  Lock,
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
          ? "Camera quay liên tục (30fps). Hệ thống tự động xử lý batch khi có file video mới, không cần chờ cuối ca"
          : "Continuous recording (30fps). System auto-processes batch when new video arrives, no waiting",
    },
    {
      icon: Zap,
      title: language === "vi" ? "Multi-Pass QR Detection" : "Multi-Pass QR Detection",
      description:
        language === "vi"
          ? "Cơ chế tìm QR qua nhiều bước lọc của sàn. Accuracy 99.9% - Tự động hoá nhận diện QR để xác nhận case xử lý"
          : "Multi-step QR filtering mechanism. 99.9% accuracy - Automate QR detection to confirm case handling",
    },
    {
      icon: Wifi,
      title: language === "vi" ? "Offline-First" : "Offline-First",
      description:
        language === "vi"
          ? "Quay local, upload batch. Làm được khi mất mạng. Uptime 99.9% - Dữ liệu luôn được bảo vệ"
          : "Local recording, batch upload. Works offline. 99.9% uptime - Data always protected",
    },
    {
      icon: Lightbulb,
      title: language === "vi" ? "Tự Động Hoá Nhận Diện" : "Automated Recognition",
      description:
        language === "vi"
          ? "Tự động nhận diện QR để xác nhận đơn hàng. Tương tự các sàn TMĐT sử dụng tự động hoá nhận diện QR"
          : "Auto QR recognition to confirm orders. Similar to e-commerce platforms using automated QR detection",
    },
    {
      icon: Expand,
      title: language === "vi" ? "Scalability" : "Scalability",
      description:
        language === "vi"
          ? "Thêm camera → Quay luôn. Batch process tự nhận. Setup chỉ 5 phút - Dễ dàng mở rộng từ 1 bàn lên 20 bàn"
          : "Add camera → Auto recording. Batch process auto-detects. 5-min setup - Scale from 1 to 20 stations easily",
    },
    {
      icon: Lock,
      title: language === "vi" ? "Bảo Mật Dữ Liệu" : "Data Security",
      description:
        language === "vi"
          ? "Mã hoá end-to-end, backup tự động, compliance GDPR - Dữ liệu seller được bảo vệ tối đa"
          : "End-to-end encryption, auto backup, GDPR compliant - Maximum seller data protection",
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
