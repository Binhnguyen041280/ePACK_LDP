import { useContext, useState } from "react";
import { LanguageContext } from "@/contexts/LanguageContext";
import { ChevronDown } from "lucide-react";

export default function FAQSection() {
  const { language } = useContext(LanguageContext);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = language === "vi" ? [
    {
      question: "Có cần máy quét QR không?",
      answer:
        "Không. ePACK chỉ cần camera thường (webcam 200k hoặc điện thoại cũ). Không cần máy quét QR chuyên dụng.",
    },
    {
      question: "Có thể tra cứu hàng loạt mã vận đơn cùng lúc không?",
      answer:
        "Có. Upload file Excel/CSV từ sàn (Shopee, Lazada, TikTok) → Chọn cột mã vận đơn → Hệ thống tự động tìm video. Thay vì 30 phút copy-paste, chỉ cần 1 phút tải file. Hỗ trợ nhiều sàn, tự động nhớ format, dễ cập nhật.",
    },
    {
      question: "Có cần 2 camera (góc rộng + zoom) không?",
      answer:
        "Không. ePACK có tính năng zoom thông minh - chỉ cần 1 camera góc rộng. Hệ thống tự động zoom vào QR (1x-4x), kéo-thả xem vùng khác. Tiết kiệm 2-3M đồng, dễ lắp đặt, vẫn chất lượng cao.",
    },
    {
      question: "Nếu mất mạng thì sao?",
      answer:
        "ePACK quay local → Làm việc bình thường. Batch upload khi có mạng lại. Uptime 99.9% so với 95% của đối thủ.",
    },
    {
      question: "Độ chính xác của AI như thế nào?",
      answer:
        "Multi-pass detection → 99.9% accuracy. Nếu miss → OCR fallback + manual review cho nghi vấn. Không bao giờ mất bằng chứng.",
    },
    {
      question: "Có thể xử lý nhiều mã trên 1 đơn không?",
      answer:
        "Có. Batch scan tự động nhận diện tất cả mã → Link đơn nhiều kiện. Không cần quét lại.",
    },
    {
      question: "Training nhân viên mất bao lâu?",
      answer:
        "Chỉ 5 phút. 'Đóng hàng bình thường, camera tự ghi' - đơn giản vô cùng. So với 30 phút của đối thủ.",
    },
    {
      question: "Có thể scale lên 20 bàn không?",
      answer:
        "Có. Thêm camera → Quay luôn → Batch process tự nhận. Setup chỉ 5 phút/bàn. Không cần config phức tạp.",
    },
    {
      question: "Dữ liệu có an toàn không?",
      answer:
        "Có. Lưu trữ encrypted, backup tự động, compliance với GDPR. Dữ liệu seller được bảo vệ tối đa.",
    },
    {
      question: "Có thể hủy bỏ bất cứ lúc nào không?",
      answer:
        "Có. Không có hợp đồng dài hạn. Bạn có thể hủy bỏ bất cứ lúc nào mà không phí phạt.",
    },
  ] : [
    {
      question: "Do I need a QR code scanner?",
      answer:
        "No. ePACK only needs a regular camera (webcam $8 or old phone). No dedicated QR scanner required.",
    },
    {
      question: "Can I search multiple tracking codes at once?",
      answer:
        "Yes. Upload Excel/CSV from platform (Shopee, Lazada, TikTok) → Select tracking code column → System auto-finds videos. Instead of 30 min copy-pasting, just 1 min upload. Multi-platform support, auto-remembers format, easy to update.",
    },
    {
      question: "Do I need 2 cameras (wide-angle + zoom)?",
      answer:
        "No. ePACK has smart zoom - only need 1 wide-angle camera. System auto-zooms QR (1x-4x), drag to pan. Save $80-120, easy install, still high quality.",
    },
    {
      question: "What if internet goes down?",
      answer:
        "ePACK records locally → Works normally. Batch uploads when internet returns. 99.9% uptime vs 95% of competitors.",
    },
    {
      question: "How accurate is the AI?",
      answer:
        "Multi-pass detection → 99.9% accuracy. If missed → OCR fallback + manual review. Never lose evidence.",
    },
    {
      question: "Can it handle multiple codes per order?",
      answer:
        "Yes. Batch scan auto-detects all codes → Links multi-item orders. No need to re-scan.",
    },
    {
      question: "How long to train employees?",
      answer:
        "Only 5 minutes. 'Pack normally, camera records' - super simple. vs 30 minutes for competitors.",
    },
    {
      question: "Can I scale to 20 stations?",
      answer:
        "Yes. Add camera → Auto records → Batch process auto-detects. 5-min setup per station. No complex config.",
    },
    {
      question: "Is my data safe?",
      answer:
        "Yes. Encrypted storage, auto backup, GDPR compliant. Your data is maximally protected.",
    },
    {
      question: "Can I cancel anytime?",
      answer:
        "Yes. No long-term contracts. Cancel anytime without penalties.",
    },
  ];

  return (
    <section id="faq" className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {language === "vi" ? "Câu Hỏi Thường Gặp" : "Frequently Asked Questions"}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {language === "vi"
              ? "Tìm câu trả lời cho các câu hỏi phổ biến về ePACK"
              : "Find answers to common questions about ePACK"}
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-border rounded-lg overflow-hidden bg-white hover:shadow-md transition-shadow"
            >
              <button
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <h3 className="text-lg font-semibold text-foreground text-left">
                  {faq.question}
                </h3>
                <ChevronDown
                  className={`w-5 h-5 text-primary flex-shrink-0 transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="px-6 py-4 bg-gray-50 border-t border-border">
                  <p className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-muted-foreground mb-4">
            {language === "vi"
              ? "Vẫn có câu hỏi? Liên hệ với chúng tôi"
              : "Still have questions? Contact us"}
          </p>
          <a
            href="mailto:support@epack.vn"
            className="inline-block px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-medium"
          >
            {language === "vi" ? "Gửi Email" : "Send Email"}
          </a>
        </div>
      </div>
    </section>
  );
}
