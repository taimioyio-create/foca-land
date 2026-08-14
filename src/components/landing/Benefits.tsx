import { Sparkles, Brain, BookMarked, TrendingUp, Star } from "lucide-react";

const items = [
  { icon: <Sparkles className="size-5" />, t: "Break tasks", s: "into small steps" },
  { icon: <Brain className="size-5" />, t: "Reduce", s: "overwhelm" },
  { icon: <BookMarked className="size-5" />, t: "Build habits", s: "that stick" },
  { icon: <TrendingUp className="size-5" />, t: "Track progress", s: "visually" },
  { icon: <Star className="size-5" />, t: "Celebrate", s: "every win" },
];

export function Benefits() {
  return (
    <section id="features" className="bg-card pb-16 pt-4">
      <div className="mx-auto max-w-6xl px-6">
        <div className="rounded-3xl bg-brand-tint/80 border border-border/60 p-8">
          <h2 className="text-center text-xl font-extrabold text-foreground sm:text-2xl">
            AI coaching that fits your brain&apos;s executive rhythm
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3 lg:grid-cols-5">
            {items.map((i) => (
              <div key={i.t} className="flex items-center gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-card text-brand shadow-soft border border-border/40">
                  {i.icon}
                </span>
                <span className="text-sm leading-tight">
                  <span className="block font-bold text-foreground">{i.t}</span>
                  <span className="text-foreground/75 font-medium">{i.s}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
