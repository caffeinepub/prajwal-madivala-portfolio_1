import { motion } from "motion/react";
import { useEffect, useState } from "react";

const typingWords = [
  "Logos",
  "Social Media",
  "Branding",
  "Thumbnails",
  "UI Graphics",
];

const stats = [
  { number: "50+", label: "Happy Clients" },
  { number: "200+", label: "Designs Delivered" },
  { number: "100%", label: "Satisfaction" },
];

export default function HeroSection() {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const word = typingWords[wordIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayed.length < word.length) {
      timeout = setTimeout(
        () => setDisplayed(word.slice(0, displayed.length + 1)),
        80,
      );
    } else if (!isDeleting && displayed.length === word.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 50);
    } else if (isDeleting && displayed.length === 0) {
      setIsDeleting(false);
      setWordIndex((i) => (i + 1) % typingWords.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, wordIndex]);

  return (
    <section
      id="home"
      className="relative flex flex-col items-center text-center px-6 pt-20 pb-10 overflow-hidden"
    >
      {/* Background vignette */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-background" />
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10 dark:opacity-20 blur-3xl"
          style={{ background: "oklch(0.84 0.13 205)" }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full opacity-5 dark:opacity-10 blur-3xl"
          style={{ background: "oklch(0.66 0.15 270)" }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto w-full">
        {/* Trust badge */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-card/60 backdrop-blur-sm text-xs text-muted-foreground mb-4 font-medium tracking-wide"
        >
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          Helping brands, creators &amp; businesses stand out visually
        </motion.div>

        {/* H1 */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight tracking-tight text-foreground mb-4"
        >
          I design brands and visuals that{" "}
          <span
            className="text-primary"
            style={{ textShadow: "0 0 40px oklch(0.84 0.13 205 / 0.5)" }}
          >
            capture attention
          </span>{" "}
          &amp; drive results
        </motion.h1>

        {/* Typing subheadline */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-lg md:text-2xl text-muted-foreground font-medium mb-5 h-10 flex items-center justify-center gap-2"
        >
          <span className="text-foreground font-semibold">{displayed}</span>
          <span className="cursor-blink text-primary font-light">|</span>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#portfolio"
            className="px-6 py-3 rounded-full font-semibold text-sm bg-primary text-primary-foreground transition-all duration-300 hover:scale-105 hover:shadow-cyan-md"
            style={{ boxShadow: "0 0 20px oklch(0.84 0.13 205 / 0.3)" }}
            data-ocid="hero.primary_button"
          >
            View My Work
          </a>
          <a
            href="#services"
            className="px-6 py-3 rounded-full font-semibold text-sm border border-border bg-card/60 backdrop-blur-sm hover:border-primary hover:text-primary transition-all duration-300"
            data-ocid="hero.secondary_button"
          >
            Get a Design
          </a>
          <a
            href="#contact"
            className="px-6 py-3 rounded-full font-semibold text-sm border border-border bg-card/60 backdrop-blur-sm hover:border-primary hover:text-primary transition-all duration-300"
            data-ocid="hero.secondary_button"
          >
            Contact Me
          </a>
        </motion.div>

        {/* Free sample teaser */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-6 text-sm text-muted-foreground"
        >
          ✨{" "}
          <span className="text-primary font-semibold">
            Get a FREE sample design
          </span>{" "}
          before you hire
        </motion.p>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="mt-6 flex items-center justify-center gap-0 flex-wrap"
        >
          {stats.map((stat, i) => (
            <div key={stat.label} className="flex items-center">
              <div className="px-6 py-3 flex flex-col items-center">
                <span className="font-display font-bold text-2xl md:text-3xl text-foreground leading-none">
                  {stat.number}
                </span>
                <span className="text-xs text-muted-foreground mt-1 tracking-wide uppercase font-medium">
                  {stat.label}
                </span>
              </div>
              {i < stats.length - 1 && <div className="w-px h-10 bg-border" />}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
