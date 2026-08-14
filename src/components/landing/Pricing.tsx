import { useState } from "react";
import { Check, Sparkles, ShieldCheck, Zap } from "lucide-react";

export function Pricing() {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <section id="pricing" className="bg-card py-20 border-t border-border/60">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3.5 py-1 text-xs font-bold text-brand">
            <Sparkles className="size-3.5" aria-hidden="true" />
            <span>TRANSPARENT, RISK-FREE PRICING</span>
          </div>
          <h2 className="mt-3 text-3xl font-extrabold text-foreground sm:text-4xl">
            Start free. Upgrade when you feel the difference.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-foreground/75 sm:text-base">
            Try full access to FOCA Pro for 3 days. No credit card required upfront.
          </p>

          {/* Monthly / Annual Toggle */}
          <div className="mt-8 flex items-center justify-center gap-3">
            <span className={`text-sm font-semibold ${!isAnnual ? "text-foreground" : "text-foreground/60"}`}>
              Monthly
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={isAnnual}
              aria-label="Toggle between monthly and annual billing"
              onClick={() => setIsAnnual(!isAnnual)}
              className="relative h-7 w-14 rounded-full bg-brand-soft p-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div
                className={`size-5 rounded-full bg-brand transition-transform shadow-xs ${
                  isAnnual ? "translate-x-7" : "translate-x-0"
                }`}
              />
            </button>
            <span className={`flex items-center gap-1.5 text-sm font-semibold ${isAnnual ? "text-foreground" : "text-foreground/60"}`}>
              Annual
              <span className="rounded-full bg-success/20 px-2 py-0.5 text-[11px] font-bold text-success">
                Save 30%
              </span>
            </span>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:items-stretch max-w-4xl mx-auto">
          {/* Free Trial Tier */}
          <div className="panel flex flex-col justify-between p-8 border-border bg-card">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-foreground/70">
                  Starter Experience
                </span>
                <span className="rounded-full bg-secondary px-3 py-1 text-xs font-bold text-foreground/80">
                  3-Day Trial
                </span>
              </div>
              <h3 className="mt-3 text-2xl font-extrabold text-foreground">Free Trial</h3>
              <p className="mt-2 text-xs leading-relaxed text-foreground/70">
                Experience full executive function coaching with zero commitment.
              </p>

              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-foreground">$0</span>
                <span className="text-sm font-medium text-foreground/70">/ first 3 days</span>
              </div>

              <ul className="mt-8 space-y-3.5 text-xs sm:text-sm font-medium text-foreground/85">
                {[
                  "3 days full access to FOCA AI Coach",
                  "Unlimited Micro-Step breakdowns",
                  "Context-switching recovery prompts",
                  "Dopamine-safe visual habit tracking",
                  "Zero credit card required to start",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="size-4 shrink-0 text-success mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <a
                href="https://rffsqtehwbcadnzrrvon.supabase.co/storage/v1/object/public/releases/app-release.apk"
                target="_blank"
                rel="noopener noreferrer"
                download="app-release.apk"
                className="block w-full rounded-2xl border-2 border-brand bg-card py-3.5 text-center text-sm font-bold text-brand transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Start free trial
              </a>
              <p className="mt-2.5 text-center text-[11px] text-foreground/60">
                No payment info needed
              </p>
            </div>
          </div>

          {/* Pro Coach Plan (Featured) */}
          <div className="panel relative flex flex-col justify-between p-8 border-2 border-brand bg-gradient-to-b from-brand-tint/80 to-card shadow-float">
            <div className="absolute -top-3.5 right-6 rounded-full bg-brand px-3.5 py-1 text-xs font-bold text-brand-foreground shadow-xs flex items-center gap-1">
              <Zap className="size-3 fill-current" /> MOST POPULAR
            </div>

            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-brand">
                  Full Focus Membership
                </span>
              </div>
              <h3 className="mt-3 text-2xl font-extrabold text-foreground">FOCA Pro</h3>
              <p className="mt-2 text-xs leading-relaxed text-foreground/70">
                Your dedicated 24/7 AI coach for overcoming task paralysis and building lasting focus habits.
              </p>

              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-brand">
                  $9.99
                </span>
                <span className="text-sm font-medium text-foreground/70">
                  / monthly {isAnnual && "(billed annually at $119.88)"}
                </span>
              </div>

              <ul className="mt-8 space-y-3.5 text-xs sm:text-sm font-medium text-foreground/85">
                {[
                  "Everything in Free Trial",
                  "Priority AI Coach response speeds",
                  "Voice & dictation task decomposition",
                  "Custom ADHD coaching persona tuning",
                  "Personalized weekly focus insights",
                  "Guaranteed 1-click cancellation anytime",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="size-4 shrink-0 text-brand mt-0.5" aria-hidden="true" />
                    <span className="font-semibold">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <a
                href="https://Focaai.ai.studio"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full rounded-2xl bg-brand py-3.5 text-center text-sm font-bold text-brand-foreground shadow-soft transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Start 3-day free trial
              </a>
              <div className="mt-3 flex items-center justify-center gap-1.5 text-center text-[11px] text-foreground/70">
                <ShieldCheck className="size-3.5 text-success" />
                <span>100% money-back guarantee • Cancel anytime</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
