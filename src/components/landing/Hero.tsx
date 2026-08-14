import { ArrowRight, Download, Sparkles } from "lucide-react";
import { DashboardMock } from "./DashboardMock";
import { PhoneMock } from "./PhoneMock";

const avatarUrls = [
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80",
];

export function Hero() {
  return (
    <section className="hero-surface pb-16 pt-8 sm:pb-20 sm:pt-12">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
        <div className="text-center lg:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand-soft/80 px-3.5 py-1.5 text-xs font-semibold text-brand">
            <Sparkles className="size-3.5" aria-hidden="true" />
            <span>Built for ADHD &amp; Executive Dysfunction</span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold leading-[1.1] sm:text-5xl lg:text-6xl">
            Stuck in task paralysis?
            <br />
            <span className="text-gradient-brand">
              Close the &ldquo;I know what to do but can&apos;t start&rdquo; gap.
            </span>
          </h1>

          <p className="mt-4 text-base text-foreground/80 sm:text-lg">
            FOCA is the AI coach that breaks overwhelming projects into tiny, friction-free micro-steps — helping your brain build momentum without the guilt or spiral.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <a
              href="https://Focaai.ai.studio"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-brand px-6 py-4 text-base font-bold text-brand-foreground shadow-float transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Start 3-day free trial <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            {/* Desktop: See how it works */}
            <a
              href="#coaching"
              className="hidden sm:inline-flex items-center justify-center gap-2 rounded-2xl border border-border bg-card px-6 py-4 text-base font-bold text-secondary-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              See how it works
            </a>
            {/* Mobile only: Download Now */}
            <a
              href="https://rffsqtehwbcadnzrrvon.supabase.co/storage/v1/object/public/releases/app-release.apk"
              target="_blank"
              rel="noopener noreferrer"
              download="app-release.apk"
              className="inline-flex sm:hidden items-center justify-center gap-2 rounded-2xl border border-border bg-card px-6 py-4 text-base font-bold text-secondary-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Download className="size-4" aria-hidden="true" />
              Download Now
            </a>
          </div>

          <p className="mt-2.5 text-xs text-foreground/70 sm:text-left text-center">
            3 days free • No credit card required • Cancel anytime
          </p>

          <div className="mt-6 flex items-center justify-center gap-4 lg:justify-start">
            <div className="flex -space-x-2.5">
              {avatarUrls.map((url, i) => (
                <img
                  key={i}
                  src={url}
                  alt={`User avatar ${i + 1}`}
                  referrerPolicy="no-referrer"
                  className="size-9 rounded-full border-2 border-card object-cover shadow-xs"
                />
              ))}
            </div>
            <div className="text-left">
              <div className="flex items-center gap-1" aria-label="5 out of 5 star rating">
                <span className="text-sm text-star" aria-hidden="true">★★★★★</span>
                <span className="text-xs font-bold text-foreground">4.9/5</span>
              </div>
              <p className="text-xs font-medium text-foreground/70">
                Trusted by 2,000+ ADHDers &amp; students
              </p>
            </div>
          </div>
        </div>

        {/* mobile: iPhone only. desktop: dashboard + floating phone */}
        <div className="relative">
          <PhoneMock className="lg:hidden" />
          <div className="hidden lg:block">
            <DashboardMock />
            <div className="absolute -bottom-20 -right-6 hidden scale-[0.72] origin-bottom-right xl:block">
              <PhoneMock />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
