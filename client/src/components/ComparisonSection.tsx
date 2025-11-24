import { useContext } from "react";
import { LanguageContext } from "@/contexts/LanguageContext";
import { translations } from "@/lib/i18n";
import { Check, X } from "lucide-react";

export default function ComparisonSection() {
  const { language } = useContext(LanguageContext);
  const t = translations[language];

  // Update comparison title and labels
  const comparisonTitle = language === "vi" ? "ePACK vs Realtime QR Scanning" : "ePACK vs Realtime QR Scanning";
  const competitorLabel = language === "vi" ? "Realtime QR scanning" : "Realtime QR scanning";

  const comparisonData = [
    {
      criteria: language === "vi" ? "Năng Suất" : "Productivity",
      competitor: "40 đơn/giờ",
      epack: "50-55 đơn/giờ",
      advantage: "+25-35%",
    },
    {
      criteria: language === "vi" ? "Stress Level" : "Stress Level",
      competitor: "Cao (8/10)",
      epack: "Thấp (3/10)",
      advantage: "-70%",
    },
    {
      criteria: language === "vi" ? "Training Time" : "Training Time",
      competitor: "5 phút",
      epack: "5 phút",
      advantage: "0%",
    },
    {
      criteria: language === "vi" ? "Bỏ Sót Đơn" : "Missed Orders",
      competitor: "1-5%",
      epack: "0.1%",
      advantage: "99.9% accuracy",
    },
    {
      criteria: language === "vi" ? "Chi Phí Thiết Bị" : "Equipment Cost",
      competitor: "1-2M/bàn",
      epack: "200k-500k/bàn",
      advantage: "-70-90%",
    },
    {
      criteria: language === "vi" ? "Chi Phí Điện/Tháng" : "Monthly Electricity",
      competitor: "430k",
      epack: "120k",
      advantage: "-310k (-72%)",
    },
    {
      criteria: language === "vi" ? "Chi Phí Storage/Tháng" : "Monthly Storage",
      competitor: "112k",
      epack: "0-45k",
      advantage: "-67-112k",
    },
    {
      criteria: language === "vi" ? "Offline Capability" : "Offline Capability",
      competitor: "❌",
      epack: "✅",
      advantage: "+5% uptime",
    },
    {
      criteria: language === "vi" ? "AI/ML Support" : "AI/ML Support",
      competitor: language === "vi" ? "Khó" : "Hard",
      epack: language === "vi" ? "Dễ" : "Easy",
      advantage: language === "vi" ? "Tính năng tốt hơn" : "Better features",
    },
    {
      criteria: language === "vi" ? "Scalability" : "Scalability",
      competitor: language === "vi" ? "Trung bình" : "Medium",
      epack: language === "vi" ? "Cao" : "High",
      advantage: "10x dễ hơn",
    },
  ];

  return (
    <section id="comparison" className="py-20 md:py-32 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {comparisonTitle}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {language === "vi"
              ? "Xem chi tiết so sánh giữa ePACK và các giải pháp quét QR thời gian thực"
              : "Detailed comparison between ePACK and real-time QR scanning solutions"}
          </p>
        </div>

        {/* Desktop Table */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full bg-white rounded-xl overflow-hidden shadow-lg">
            <thead>
              <tr className="bg-gradient-to-r from-primary to-primary/80 text-white">
                <th className="px-6 py-4 text-left font-bold">
                  {t.comparison.criteria}
                </th>
                <th className="px-6 py-4 text-left font-bold">
                  {competitorLabel}
                </th>
                <th className="px-6 py-4 text-left font-bold text-secondary">
                  {t.comparison.epack}
                </th>
                <th className="px-6 py-4 text-left font-bold">
                  {t.comparison.advantage}
                </th>
              </tr>
            </thead>
            <tbody>
              {comparisonData.map((row, index) => (
                <tr
                  key={index}
                  className={`border-t border-border ${
                    index % 2 === 0 ? "bg-white" : "bg-gray-50"
                  } hover:bg-primary/5 transition-colors`}
                >
                  <td className="px-6 py-4 font-semibold text-foreground">
                    {row.criteria}
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">
                    {row.competitor}
                  </td>
                  <td className="px-6 py-4 font-semibold text-primary">
                    {row.epack}
                  </td>
                  <td className="px-6 py-4 font-bold text-secondary">
                    {row.advantage}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="lg:hidden space-y-4">
          {comparisonData.map((row, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-4 shadow-sm border border-border"
            >
              <h3 className="font-bold text-foreground mb-3">{row.criteria}</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">
                    {t.comparison.competitor}
                  </p>
                  <p className="text-sm font-semibold text-foreground">
                    {row.competitor}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">
                    {t.comparison.epack}
                  </p>
                  <p className="text-sm font-semibold text-primary">
                    {row.epack}
                  </p>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-border">
                <p className="text-sm font-bold text-secondary">
                  {t.comparison.advantage}: {row.advantage}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Box */}
        <div className="mt-16 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-xl p-8 border border-primary/20">
          <h3 className="text-2xl font-bold text-foreground mb-4">
            {language === "vi" ? "Tóm Tắt" : "Summary"}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-bold text-foreground mb-2">
                {language === "vi" ? "Chi Phí Vận Hành/Tháng" : "Monthly Operating Cost"}
              </h4>
              <p className="text-sm text-muted-foreground mb-2">
                {language === "vi" ? "Realtime QR Scanning:" : "Realtime QR Scanning:"}
              </p>
              <p className="text-lg font-bold text-foreground">761-1.011k</p>
              <p className="text-sm text-muted-foreground mt-2">
                {language === "vi" ? "ePACK:" : "ePACK:"}
              </p>
              <p className="text-lg font-bold text-primary">359-404k</p>
            </div>
            <div>
              <h4 className="font-bold text-foreground mb-2">
                {language === "vi" ? "Chi Phí Vận Hành/Năm" : "Annual Operating Cost"}
              </h4>
              <p className="text-sm text-muted-foreground mb-2">
                {language === "vi" ? "Đối Thủ:" : "Competitor:"}
              </p>
              <p className="text-lg font-bold text-foreground">9.1-12.1M</p>
              <p className="text-sm text-muted-foreground mt-2">
                {language === "vi" ? "ePACK:" : "ePACK:"}
              </p>
              <p className="text-lg font-bold text-primary">4.3-4.8M</p>
            </div>
            <div>
              <h4 className="font-bold text-foreground mb-2">
                {language === "vi" ? "ROI" : "ROI"}
              </h4>
              <p className="text-sm text-muted-foreground mb-2">
                {language === "vi"
                  ? "Hoàn vốn đầu tư ban đầu:"
                  : "Break-even initial investment:"}
              </p>
              <p className="text-lg font-bold text-secondary">3-6 tháng</p>
              <p className="text-sm text-muted-foreground mt-2">
                {language === "vi"
                  ? "Tiết kiệm hàng năm:"
                  : "Annual savings:"}
              </p>
              <p className="text-lg font-bold text-primary">4.8-7.3M</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
