import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { useContext } from "react";
import { LanguageContext } from "@/contexts/LanguageContext";
import { translations } from "@/lib/i18n";

export default function PricingSection() {
  const { language } = useContext(LanguageContext);
  const t = translations[language];

  const plans = [
    {
      name: t.pricing.free,
      price: "0",
      description: t.pricing.freeDesc,
      features: t.pricing.freeFeatures.split(", "),
      cta: t.pricing.tryFree,
      highlighted: false,
      target: language === "vi" ? "Seller siêu nhỏ" : "Micro sellers",
    },
    {
      name: t.pricing.basic,
      price: "29.000",
      priceLabel: language === "vi" ? "₫/30 ngày" : "₫/30 days",
      description: t.pricing.basicDesc,
      features: t.pricing.basicFeatures.split(", "),
      cta: t.pricing.upgrade,
      highlighted: false,
      target: t.pricing.target100,
      planNote: language === "vi" ? "Starter plan - Custom Mode only, max 5 cameras" : "Starter plan - Custom Mode only, max 5 cameras",
    },
    {
      name: t.pricing.pro,
      price: "249.000",
      priceLabel: language === "vi" ? "₫/30 ngày" : "₫/30 days",
      description: t.pricing.proDesc,
      features: t.pricing.proFeatures.split(", "),
      cta: t.pricing.cta,
      highlighted: true,
      badge: t.pricing.recommended,
      target: t.pricing.target300,
      planNote: language === "vi" ? "Pro plan - Full automation with Default Mode, max 10 cameras" : "Pro plan - Full automation with Default Mode, max 10 cameras",
    },
    {
      name: t.pricing.enterprise,
      price: language === "vi" ? "Tùy chỉnh" : "Custom",
      description: t.pricing.enterpriseDesc,
      features: t.pricing.enterpriseFeatures.split(", "),
      cta: t.pricing.contact,
      highlighted: false,
      target: t.pricing.target1000,
    },
  ];

  return (
    <section id="pricing" className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {t.pricing.title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {language === "vi"
              ? "Chọn gói phù hợp với quy mô kinh doanh của bạn"
              : "Choose the plan that fits your business scale"}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-xl overflow-hidden transition-all ${
                plan.highlighted
                  ? "ring-2 ring-primary shadow-2xl scale-105 md:scale-100"
                  : "border border-border shadow-sm hover:shadow-lg"
              } ${plan.highlighted ? "bg-gradient-to-b from-primary/5 to-white" : "bg-white"}`}
            >
              {plan.badge && (
                <div className="absolute top-0 left-0 right-0 bg-primary text-white text-center py-2 text-sm font-bold">
                  {plan.badge}
                </div>
              )}

              <div className={`p-6 ${plan.badge ? "pt-16" : ""}`}>
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  {plan.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {plan.target}
                </p>

                <div className="mb-6">
                  <span className="text-4xl font-bold text-foreground">
                    {plan.price}
                  </span>
                  {plan.priceLabel && (
                    <span className="text-muted-foreground ml-2">
                      {plan.priceLabel}
                    </span>
                  )}
                </div>

                <p className="text-sm text-muted-foreground mb-2">
                  {plan.description}
                </p>
                {plan.planNote && (
                  <p className="text-xs text-muted-foreground mb-6 italic">
                    {plan.planNote}
                  </p>
                )}

                <Button
                  className={`w-full mb-6 ${
                    plan.highlighted
                      ? "bg-primary hover:bg-primary/90"
                      : "bg-gray-100 text-foreground hover:bg-gray-200"
                  }`}
                >
                  {plan.cta}
                </Button>

                <div className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-muted-foreground">
                        {feature.trim()}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-xl p-8 text-center">
          <h3 className="text-2xl font-bold text-foreground mb-2">
            {language === "vi"
              ? "Không chắc chọn gói nào?"
              : "Not sure which plan?"}
          </h3>
          <p className="text-muted-foreground mb-6">
            {language === "vi"
              ? "Liên hệ với chúng tôi để được tư vấn miễn phí"
              : "Contact us for free consultation"}
          </p>
          <Button className="bg-primary hover:bg-primary/90">
            {t.footer.contact}
          </Button>
        </div>
      </div>
    </section>
  );
}
