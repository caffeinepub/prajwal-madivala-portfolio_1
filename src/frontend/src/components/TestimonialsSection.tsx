import { Skeleton } from "@/components/ui/skeleton";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useState } from "react";
import { useClientReviews } from "../hooks/useQueries";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

const STAR_POSITIONS = [1, 2, 3, 4, 5];
const SKELETON_KEYS = ["sk-a", "sk-b", "sk-c"];

function StarRow({ rating }: { rating: bigint }) {
  return (
    <div className="flex gap-1 mb-3">
      {STAR_POSITIONS.map((pos) => (
        <Star
          key={pos}
          className="w-5 h-5"
          fill={pos <= Number(rating) ? "oklch(0.82 0.18 80)" : "none"}
          style={{
            color:
              pos <= Number(rating) ? "oklch(0.82 0.18 80)" : "oklch(0.5 0 0)",
          }}
        />
      ))}
    </div>
  );
}

interface ReviewCardProps {
  review: {
    clientName: string;
    company: string;
    reviewText: string;
    rating: bigint;
    projectType: string;
  };
  isCenter: boolean;
  ocid: string;
}

function ReviewCard({ review, isCenter, ocid }: ReviewCardProps) {
  return (
    <div
      className={`p-6 rounded-xl border transition-all duration-300 flex flex-col h-full ${
        isCenter
          ? "border-primary/50 bg-card scale-[1.02]"
          : "border-border bg-card/60"
      }`}
      style={{
        boxShadow: isCenter
          ? "0 0 30px oklch(0.84 0.13 205 / 0.15)"
          : undefined,
      }}
      data-ocid={ocid}
    >
      <StarRow rating={review.rating} />
      <p className="text-sm text-muted-foreground leading-relaxed mb-4 italic flex-1">
        &ldquo;{review.reviewText}&rdquo;
      </p>
      <div className="border-t border-border pt-4">
        <p className="font-display font-bold text-sm text-foreground">
          {review.clientName}
        </p>
        <p className="text-xs text-muted-foreground">{review.company}</p>
      </div>
    </div>
  );
}

export default function TestimonialsSection() {
  const { data: reviews, isLoading } = useClientReviews();
  const [active, setActive] = useState(0);
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();

  const total = reviews?.length ?? 0;
  const prev = () => setActive((a) => (a - 1 + total) % total);
  const next = () => setActive((a) => (a + 1) % total);

  return (
    <section className="py-16 px-6 bg-secondary/20">
      <div className="max-w-6xl mx-auto">
        <div
          ref={ref}
          className={`section-hidden ${isVisible ? "section-visible" : ""}`}
        >
          <div className="text-center mb-10">
            <p className="text-primary text-xs font-bold tracking-[0.3em] uppercase mb-3">
              Social Proof
            </p>
            <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-foreground">
              Client Reviews
            </h2>
          </div>

          {isLoading ? (
            <div
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
              data-ocid="testimonials.loading_state"
            >
              {SKELETON_KEYS.map((k) => (
                <Skeleton key={k} className="h-48 rounded-xl" />
              ))}
            </div>
          ) : (
            <>
              <div className="hidden md:grid grid-cols-3 gap-6 items-stretch">
                {(reviews ?? []).map((review, i) => (
                  <ReviewCard
                    key={review.clientName}
                    review={review}
                    isCenter={i === active % (reviews?.length ?? 1)}
                    ocid={`testimonials.item.${i + 1}`}
                  />
                ))}
              </div>

              <div className="md:hidden">
                {reviews && reviews.length > 0 && (
                  <ReviewCard
                    review={reviews[active]}
                    isCenter
                    ocid="testimonials.card"
                  />
                )}
              </div>

              <div className="flex items-center justify-center gap-4 mt-8">
                <button
                  type="button"
                  onClick={prev}
                  className="w-10 h-10 rounded-full border border-border bg-card flex items-center justify-center hover:border-primary hover:text-primary transition-all duration-200"
                  aria-label="Previous"
                  data-ocid="testimonials.pagination_prev"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <div className="flex gap-2">
                  {(reviews ?? []).map((review, i) => (
                    <button
                      type="button"
                      key={review.clientName}
                      onClick={() => setActive(i)}
                      className={`rounded-full transition-all duration-200 ${
                        i === active
                          ? "w-6 h-2 bg-primary"
                          : "w-2 h-2 bg-border hover:bg-muted-foreground"
                      }`}
                      aria-label={`Go to review ${i + 1}`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={next}
                  className="w-10 h-10 rounded-full border border-border bg-card flex items-center justify-center hover:border-primary hover:text-primary transition-all duration-200"
                  aria-label="Next"
                  data-ocid="testimonials.pagination_next"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
