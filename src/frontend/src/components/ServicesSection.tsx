import { Package, Palette, Share2, Youtube } from "lucide-react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

const services = [
  {
    icon: Palette,
    title: "Logo Design",
    description:
      "Memorable, scalable logo marks and wordmarks that capture your brand essence and leave a lasting impression.",
    color: "oklch(0.84 0.13 205)",
  },
  {
    icon: Share2,
    title: "Social Media Posts",
    description:
      "Scroll-stopping graphics for Instagram, Facebook, and Twitter designed to boost engagement and grow your audience.",
    color: "oklch(0.78 0.16 160)",
  },
  {
    icon: Youtube,
    title: "Thumbnails",
    description:
      "High-CTR YouTube and ad thumbnails engineered to make viewers click. Bold, clear, and attention-grabbing.",
    color: "oklch(0.68 0.19 25)",
  },
  {
    icon: Package,
    title: "Branding Kits",
    description:
      "Complete visual identity systems: logo, color palette, typography, icons, and brand guidelines in one package.",
    color: "oklch(0.72 0.18 280)",
  },
];

export default function ServicesSection() {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();

  return (
    <section id="services" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div
          ref={ref}
          className={`section-hidden ${isVisible ? "section-visible" : ""}`}
        >
          <div className="text-center mb-16">
            <p className="text-primary text-xs font-bold tracking-[0.3em] uppercase mb-3">
              What I Offer
            </p>
            <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-foreground">
              Core Services
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((svc, i) => {
              const Icon = svc.icon;
              return (
                <div
                  key={svc.title}
                  className="card-glow group relative p-6 rounded-xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 cursor-default"
                  style={{ transitionDelay: `${i * 80}ms` }}
                  data-ocid="services.card"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                    style={{ background: `${svc.color}20` }}
                  >
                    <Icon className="w-6 h-6" style={{ color: svc.color }} />
                  </div>
                  <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                    {svc.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {svc.description}
                  </p>
                  <a
                    href="#contact"
                    className="inline-block mt-4 text-xs font-semibold text-primary hover:underline"
                    data-ocid="services.link"
                  >
                    View More →
                  </a>
                  <div
                    className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{ boxShadow: `inset 0 0 0 1px ${svc.color}60` }}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
