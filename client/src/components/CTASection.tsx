import { Button } from "@/components/ui/button";
import { useContext } from "react";
import { LanguageContext } from "@/contexts/LanguageContext";

export default function CTASection() {
  const { language } = useContext(LanguageContext);

  return (
    <section className="py-20 md:py-32 bg-gradient-to-r from-primary via-primary/90 to-secondary text-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
          {language === "vi"
            ? "Sẵn Sàng Tăng Tốc & Tiết Kiệm Chi Phí?"
            : "Ready to Boost Productivity & Save Costs?"}
        </h2>

        <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto opacity-95">
          {language === "vi"
            ? "Hơn 500 seller đã chọn ePACK. Dùng thử 30 ngày miễn phí - Không cần thẻ tín dụng!"
            : "500+ sellers trust ePACK. Start your 30-day free trial - No credit card required!"}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            size="lg"
            className="bg-white text-primary hover:bg-gray-100 font-bold px-8"
          >
            {language === "vi"
              ? "Dùng Thử Miễn Phí Ngay"
              : "Start Free Trial Now"}
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-white text-white hover:bg-white/10 font-bold px-8"
          >
            {language === "vi" ? "Xem Demo Video" : "Watch Demo Video"}
          </Button>
        </div>

        <p className="text-sm mt-8 opacity-80">
          {language === "vi"
            ? "✅ Không cần thẻ tín dụng • Hủy bỏ bất cứ lúc nào • Hỗ trợ 24/7"
            : "✅ No credit card • Cancel anytime • 24/7 support"}
        </p>
      </div>
    </section>
  );
}
