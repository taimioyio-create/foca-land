import { ShieldCheck, Brain, Sparkles, HeartHandshake, Zap } from "lucide-react";

export function LogoStrip() {
  const badges = [
    { icon: <Brain className="size-4 text-brand" />, label: "Executive Function First" },
    { icon: <Zap className="size-4 text-warm" />, label: "Dopamine-Safe UI" },
    { icon: <HeartHandshake className="size-4 text-success" />, label: "Zero-Guilt Nudges" },
    { icon: <Sparkles className="size-4 text-brand" />, label: "Micro-Step AI" },
    { icon: <ShieldCheck className="size-4 text-foreground/80" />, label: "100% Private & Encrypted" },
  ];

  return (
    <div className="border-y border-border/80 bg-brand-tint/60 py-6">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-center text-xs font-bold uppercase tracking-wider text-foreground/70">
          Designed around evidence-based ADHD strategies &amp; cognitive ease
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-4 sm:gap-8">
          {badges.map((b, i) => (
            <div
              key={i}
              className="flex items-center gap-2 rounded-xl border border-border/60 bg-card px-3.5 py-2 text-xs font-semibold text-foreground shadow-xs"
            >
              {b.icon}
              <span>{b.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
