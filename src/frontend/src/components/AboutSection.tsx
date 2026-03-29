import { useScrollAnimation } from "../hooks/useScrollAnimation";

const tools = ["Photoshop", "Illustrator", "Figma"];
const strengths = ["Creativity", "Fast Delivery", "Attention to Detail"];

export default function AboutSection() {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();

  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div
          ref={ref}
          className={`section-hidden ${isVisible ? "section-visible" : ""}`}
        >
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: visual */}
            <div className="relative">
              <div
                className="relative w-full aspect-square max-w-sm mx-auto rounded-2xl overflow-hidden border border-border"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.145 0.022 240), oklch(0.19 0.028 240))",
                }}
              >
                {/* Abstract initials design */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    <div
                      className="absolute -inset-8 rounded-full opacity-20 blur-2xl"
                      style={{ background: "oklch(0.84 0.13 205)" }}
                    />
                    <span
                      className="relative font-display font-bold text-8xl"
                      style={{
                        color: "oklch(0.84 0.13 205)",
                        textShadow: "0 0 60px oklch(0.84 0.13 205 / 0.6)",
                      }}
                    >
                      PM
                    </span>
                  </div>
                </div>
                {/* Decorative grid */}
                <div
                  className="absolute inset-0 opacity-5"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle, oklch(0.84 0.13 205) 1px, transparent 1px)",
                    backgroundSize: "24px 24px",
                  }}
                />
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-4 -right-4 lg:right-8 px-4 py-3 rounded-xl border border-border bg-card shadow-lg">
                <p className="text-xs text-muted-foreground font-medium">
                  Open for projects
                </p>
                <p className="font-display font-bold text-sm text-primary">
                  Available Now ✦
                </p>
              </div>
            </div>

            {/* Right: content */}
            <div>
              <p className="text-primary text-xs font-bold tracking-[0.3em] uppercase mb-3">
                About Me
              </p>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-6 leading-tight">
                I help brands create strong visual identity that{" "}
                <span className="text-primary">attracts customers</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Hi, I'm{" "}
                <span className="text-foreground font-semibold">
                  Prajwal Madivala
                </span>
                , a graphic designer focused on creating clean, modern, and
                high-impact designs for brands and creators. I specialize in
                branding, social media creatives, and visual storytelling that
                helps businesses grow.
              </p>

              {/* Tools */}
              <div className="mb-6">
                <p className="text-xs font-bold tracking-widest uppercase text-muted-foreground mb-3">
                  Tools
                </p>
                <div className="flex flex-wrap gap-2">
                  {tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-3 py-1.5 rounded-full text-xs font-semibold border border-primary/30 text-primary bg-primary/10"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {/* Strengths */}
              <div>
                <p className="text-xs font-bold tracking-widest uppercase text-muted-foreground mb-3">
                  Strengths
                </p>
                <div className="flex flex-wrap gap-2">
                  {strengths.map((s) => (
                    <span
                      key={s}
                      className="px-3 py-1.5 rounded-full text-xs font-semibold border border-border bg-secondary text-foreground"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href="#contact"
                className="inline-block mt-8 px-6 py-3 rounded-full font-semibold text-sm bg-primary text-primary-foreground hover:scale-105 transition-all duration-300"
                style={{ boxShadow: "0 0 20px oklch(0.84 0.13 205 / 0.3)" }}
                data-ocid="about.primary_button"
              >
                Let's Work Together
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
