import { DollarSign, Heart, Sparkles, Zap } from "lucide-react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

const usps = [
  {
    icon: Sparkles,
    title: "Clean & Modern Design",
    description:
      "Every design is crafted with a sharp eye for aesthetics — minimal clutter, maximum impact.",
    color: "oklch(0.84 0.13 205)",
  },
  {
    icon: Zap,
    title: "Fast Turnaround",
    description:
      "Timely delivery without compromising quality. Most projects completed within 24–72 hours.",
    color: "oklch(0.82 0.18 80)",
  },
  {
    icon: DollarSign,
    title: "Affordable Pricing",
    description:
      "Premium design quality at accessible price points, with flexible packages for every budget.",
    color: "oklch(0.78 0.16 160)",
  },
  {
    icon: Heart,
    title: "Client-Focused Approach",
    description:
      "Your vision is the priority. I listen, iterate, and refine until you're completely satisfied.",
    color: "oklch(0.68 0.19 25)",
  },
];

export default function USPSection() {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();

  return (
    <section className="py-24 px-6 bg-secondary/20">
      <div className="max-w-6xl mx-auto">
        <div
          ref={ref}
          className={`section-hidden ${isVisible ? "section-visible" : ""}`}
        >
          <div className="text-center mb-16">
            <p className="text-primary text-xs font-bold tracking-[0.3em] uppercase mb-3">
              Why Work With Me
            </p>
            <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-foreground">
              Why Choose Me
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {usps.map((usp, i) => {
              const Icon = usp.icon;
              return (
                <div
                  key={usp.title}
                  className="text-center p-6 rounded-xl border border-border bg-card"
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5"
                    style={{ background: `${usp.color}18` }}
                  >
                    <Icon className="w-7 h-7" style={{ color: usp.color }} />
                  </div>
                  <h3 className="font-display font-semibold text-base text-foreground mb-2">
                    {usp.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {usp.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
