import { useState, useEffect, useCallback, useRef } from "react";
import { ChevronLeft, ChevronRight, Quote, Sparkles } from "lucide-react";

interface Testimonial {
  id: string;
  name: string;
  role: string;
  shortTag: string;
  avatar: string;
  task: string;
  quote: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    id: "sarah-m",
    name: "Sarah M.",
    role: "PhD Candidate in Neuroscience",
    shortTag: "PhD Dissertation",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80",
    task: "Avoided writing dissertation chapter 2 for 3 weeks",
    quote: "I stared at a blank Google Doc in complete task paralysis. FOCA asked me to type just ONE sentence outline for section 2.1. Within 10 minutes, the executive freeze vanished and I wrote 4 pages.",
    rating: 5,
  },
  {
    id: "marcus-k",
    name: "Marcus K.",
    role: "Senior Software Engineer",
    shortTag: "300+ Inbox Tickets",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&q=80",
    task: "Overwhelmed by 300+ unread backlog tickets",
    quote: "When my inbox hit 300+ items, my brain shut down and I wanted to close my laptop. FOCA asked 2 simple questions to extract 1 urgent ticket and guided me through it step-by-step. Zero guilt, total clarity.",
    rating: 5,
  },
  {
    id: "elena-r",
    name: "Elena R.",
    role: "Freelance Brand Designer",
    shortTag: "Invoicing & Taxes",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80",
    task: "Paralyzed by client invoice & tax filing backlog",
    quote: "Context-switching used to ruin my entire afternoon. FOCA acts like a gentle body double that holds my focus without nagging red notifications. I finished 6 weeks of bookkeeping in 40 minutes.",
    rating: 5,
  },
  {
    id: "david-l",
    name: "Dr. David L.",
    role: "Medical Resident with ADHD",
    shortTag: "Medical Charting",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80",
    task: "Stuck on medical chart documentation after 14h shifts",
    quote: "Most productivity apps assume your executive function is intact. FOCA meets me right in the middle of severe brain fog and breaks chart notes into micro-prompts I can actually execute.",
    rating: 5,
  },
];

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const nextTestimonial = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prevTestimonial = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextTestimonial, 6000);
    return () => clearInterval(interval);
  }, [isPaused, nextTestimonial]);

  // Touch handlers for mobile swiping
  const handleTouchStart = (e: React.TouchEvent) => {
    setIsPaused(true);
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 40;

    if (distance > minSwipeDistance) {
      nextTestimonial();
    } else if (distance < -minSwipeDistance) {
      prevTestimonial();
    }

    touchStartX.current = null;
    touchEndX.current = null;
    setIsPaused(false);
  };

  return (
    <section id="testimonials" className="bg-card py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <h2 className="text-2xl font-extrabold text-foreground sm:text-4xl">
            From frozen in place to real momentum
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-xs text-foreground/75 sm:text-base">
            How people with ADHD and executive dysfunction broke through task paralysis with FOCA.
          </p>
        </div>

        {/* Carousel container */}
        <div 
          className="relative mt-8 sm:mt-12"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div className="flex items-center justify-between gap-2 sm:gap-4">
            {/* Desktop Left Button */}
            <button
              type="button"
              onClick={prevTestimonial}
              aria-label="Show previous testimonial"
              className="hidden sm:flex size-11 shrink-0 items-center justify-center rounded-full border border-border bg-card text-brand shadow-soft transition-transform hover:scale-105 hover:bg-brand-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ChevronLeft className="size-5" />
            </button>

            {/* Testimonials list - 1 card on Mobile, 2 cards on Desktop */}
            <div className="w-full grid gap-6 md:grid-cols-2">
              {/* Card 1: Always activeIndex */}
              {[
                testimonials[activeIndex],
                // On desktop, show second card as activeIndex + 1
                testimonials[(activeIndex + 1) % testimonials.length],
              ].map((t, i) => (
                <article
                  key={`${t.id}-${i}`}
                  className={`panel flex flex-col justify-between p-5 sm:p-6 transition-all duration-300 hover:shadow-float border-border/80 bg-card ${
                    i === 1 ? "hidden md:flex" : "flex"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <img
                          src={t.avatar}
                          alt={`${t.name} photo`}
                          referrerPolicy="no-referrer"
                          className="size-11 sm:size-12 rounded-full border-2 border-brand/20 object-cover shadow-xs"
                        />
                        <div>
                          <h3 className="text-sm font-bold text-foreground">{t.name}</h3>
                          <p className="text-[11px] sm:text-xs font-medium text-foreground/70">{t.role}</p>
                        </div>
                      </div>
                      <div className="flex items-center shrink-0" aria-label={`${t.rating} out of 5 stars`}>
                        <span className="text-xs sm:text-sm text-star" aria-hidden="true">★★★★★</span>
                      </div>
                    </div>

                    <div className="mt-3.5 sm:mt-4 rounded-xl border border-brand/10 bg-brand-tint/60 px-3 py-1.5 text-xs font-semibold text-brand">
                      <span className="font-bold text-foreground/80">Stuck on: </span>
                      {t.task}
                    </div>

                    <div className="mt-3.5 sm:mt-4 flex gap-2">
                      <Quote className="size-4 sm:size-5 shrink-0 fill-brand/20 text-brand" aria-hidden="true" />
                      <p className="text-xs leading-relaxed text-foreground/85 sm:text-sm">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 sm:mt-6 flex items-center justify-between border-t border-border/60 pt-3.5 text-[11px] sm:text-xs font-medium text-foreground/70">
                    <span>Verified FOCA User</span>
                    <span className="flex items-center gap-1 text-brand font-semibold">
                      <Sparkles className="size-3" aria-hidden="true" /> Unstuck in &lt;15 mins
                    </span>
                  </div>
                </article>
              ))}
            </div>

            {/* Desktop Right Button */}
            <button
              type="button"
              onClick={nextTestimonial}
              aria-label="Show next testimonial"
              className="hidden sm:flex size-11 shrink-0 items-center justify-center rounded-full border border-border bg-card text-brand shadow-soft transition-transform hover:scale-105 hover:bg-brand-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>

          {/* Mobile Bottom Navigation Controls */}
          <div className="mt-6 flex items-center justify-between sm:hidden px-2">
            <button
              type="button"
              onClick={prevTestimonial}
              aria-label="Previous story"
              className="flex items-center gap-1 rounded-xl border border-border bg-card px-3.5 py-2 text-xs font-bold text-foreground shadow-xs active:bg-brand-soft focus-visible:outline-none"
            >
              <ChevronLeft className="size-4 text-brand" /> Prev
            </button>

            <div className="flex items-center gap-1.5">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    i === activeIndex
                      ? "w-6 bg-brand"
                      : "w-2 bg-border"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={nextTestimonial}
              aria-label="Next story"
              className="flex items-center gap-1 rounded-xl border border-border bg-card px-3.5 py-2 text-xs font-bold text-foreground shadow-xs active:bg-brand-soft focus-visible:outline-none"
            >
              Next <ChevronRight className="size-4 text-brand" />
            </button>
          </div>

          {/* Desktop Dots Pagination */}
          <div className="hidden sm:flex mt-8 justify-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActiveIndex(i)}
                aria-label={`Go to testimonial slide ${i + 1}`}
                className={`h-2.5 rounded-full transition-all ${
                  i === activeIndex
                    ? "w-8 bg-brand"
                    : "w-2.5 bg-border hover:bg-brand-soft"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
