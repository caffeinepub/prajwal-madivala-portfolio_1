import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Eye } from "lucide-react";
import { usePortfolioProjects } from "../hooks/useQueries";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

const projectImages: Record<string, string> = {
  Logo: "/assets/generated/project-logo-design.dim_800x600.jpg",
  "Social Media": "/assets/generated/project-social-media.dim_800x600.jpg",
  Branding: "/assets/generated/project-branding.dim_800x600.jpg",
  Thumbnail: "/assets/generated/project-thumbnail.dim_800x600.jpg",
  Illustration: "/assets/generated/project-illustration.dim_800x600.jpg",
  Templates: "/assets/generated/project-templates.dim_800x600.jpg",
};

const projectImagesArr = Object.values(projectImages);

const categoryColors: Record<string, string> = {
  Logo: "oklch(0.84 0.13 205)",
  "Social Media": "oklch(0.78 0.16 160)",
  Branding: "oklch(0.72 0.18 280)",
  Thumbnail: "oklch(0.68 0.19 25)",
};

const SKELETON_KEYS = ["sk-a", "sk-b", "sk-c", "sk-d", "sk-e", "sk-f"];

export default function PortfolioSection() {
  const { data: projects, isLoading } = usePortfolioProjects();
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();

  return (
    <section id="portfolio" className="py-16 px-6 bg-secondary/20">
      <div className="max-w-6xl mx-auto">
        <div
          ref={ref}
          className={`section-hidden ${isVisible ? "section-visible" : ""}`}
        >
          <div className="text-center mb-10">
            <p className="text-primary text-xs font-bold tracking-[0.3em] uppercase mb-3">
              My Work
            </p>
            <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-foreground">
              Portfolio
            </h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
              A selection of projects spanning branding, social media, and
              digital design.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {isLoading
              ? SKELETON_KEYS.map((k) => (
                  <Skeleton
                    key={k}
                    className="h-64 rounded-xl"
                    data-ocid="portfolio.loading_state"
                  />
                ))
              : (projects ?? []).map((project, i) => {
                  const img =
                    projectImages[project.category] ??
                    projectImagesArr[i % projectImagesArr.length];
                  const color =
                    categoryColors[project.category] ?? "oklch(0.84 0.13 205)";
                  return (
                    <div
                      key={project.title}
                      className="group relative rounded-xl overflow-hidden border border-border bg-card cursor-pointer transition-all duration-300 hover:-translate-y-1 flex flex-col"
                      style={{ transitionDelay: `${i * 60}ms` }}
                      data-ocid={`portfolio.item.${i + 1}`}
                    >
                      <div className="relative h-52 overflow-hidden">
                        <img
                          src={img}
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                          <div
                            className="w-12 h-12 rounded-full flex items-center justify-center"
                            style={{ background: color }}
                          >
                            <Eye className="w-5 h-5 text-background" />
                          </div>
                        </div>
                      </div>

                      <div className="p-4 flex flex-col flex-1">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h3 className="font-display font-semibold text-base text-foreground">
                            {project.title}
                          </h3>
                          <Badge
                            variant="secondary"
                            className="shrink-0 text-xs"
                            style={{ color, border: `1px solid ${color}40` }}
                          >
                            {project.category}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {project.description}
                        </p>
                      </div>

                      <div
                        className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                        style={{ boxShadow: `inset 0 0 0 1px ${color}50` }}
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
