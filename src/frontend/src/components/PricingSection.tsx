import { Skeleton } from "@/components/ui/skeleton";
import { usePricing } from "../hooks/useQueries";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

const specializations = [
  { emoji: "🎥", label: "YouTube Creators" },
  { emoji: "🚀", label: "Startups" },
  { emoji: "🛒", label: "E-commerce Brands" },
];

const _serviceDescriptions: Record<string, string> = {
  "Logo Design":
    "Custom logo and brand mark with unlimited revisions until you love it.",
  "Social Media":
    "Eye-catching posts, stories, and templates tailored to your brand.",
  "Thumbnail Design":
    "High-CTR YouTube thumbnails that get more clicks and views.",
  "Branding Package":
    "Complete brand identity — logo, colors, typography, and brand guide.",
};

const SKELETON_KEYS = ["sk-a", "sk-b", "sk-c", "sk-d"];

export default function PricingSection() {
  const { data: services, isLoading } = usePricing();
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();

  return (
    <section id="pricing" className="py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div
          ref={ref}
          className={`section-hidden ${isVisible ? "section-visible" : ""}`}
        >
          <div className="text-center mb-10">
            <p className="text-primary text-xs font-bold tracking-[0.3em] uppercase mb-3">
              Transparent Rates
            </p>
            <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-foreground">
              Pricing
            </h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
              Affordable, high-quality design for every budget. All prices in ₹
              INR &amp; $ USD.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {isLoading
              ? SKELETON_KEYS.map((k) => (
                  <Skeleton
                    key={k}
                    className="h-48 rounded-xl"
                    data-ocid="pricing.loading_state"
                  />
                ))
              : (services ?? []).map((svc, i) => (
                  <div
                    key={svc.name}
                    className="card-glow group p-6 rounded-xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 flex flex-col"
                    data-ocid={`pricing.item.${i + 1}`}
                  >
                    <h3 className="font-display font-semibold text-sm text-foreground mb-3">
                      {svc.name}
                    </h3>
                    <div className="mb-1">
                      <span className="text-2xl font-bold font-display text-foreground">
                        ₹{Number(svc.priceINR_min).toLocaleString("en-IN")}–
                        {Number(svc.priceINR_max).toLocaleString("en-IN")}
                      </span>
                    </div>
                    <div className="text-sm text-muted-foreground mb-4">
                      ${Number(svc.priceUSD_min)}–${Number(svc.priceUSD_max)}
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed flex-1">
                      serviceDescriptions[svc.name] ?? "Professional design
                      service with fast delivery and revisions included."
                    </p>
                    <a
                      href="#contact"
                      className="mt-4 block text-center text-xs font-semibold py-2 px-4 rounded-full border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-200"
                      data-ocid="pricing.button"
                    >
                      Get Quote
                    </a>
                  </div>
                ))}
          </div>

          <div className="text-center mb-12">
            <p className="text-muted-foreground text-sm">
              Need something custom?{" "}
              <a
                href="#contact"
                className="text-primary font-semibold hover:underline"
              >
                Let&apos;s discuss custom pricing →
              </a>
            </p>
          </div>

          <div className="border border-border rounded-2xl p-8 bg-card">
            <p className="text-center text-xs font-bold tracking-[0.3em] uppercase text-primary mb-6">
              I Specialize In
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {specializations.map((s) => (
                <div
                  key={s.label}
                  className="flex items-center gap-2 px-5 py-3 rounded-full border border-border bg-secondary/40 text-sm font-semibold text-foreground"
                >
                  <span>{s.emoji}</span>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
            <p className="text-center mt-6 text-sm text-muted-foreground">
              ✨{" "}
              <span className="text-primary font-semibold">
                FREE sample design
              </span>{" "}
              available — try before you hire!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
