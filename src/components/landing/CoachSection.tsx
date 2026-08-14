import { Sparkles, ArrowRight } from "lucide-react";

const features = [
  { title: "Understands executive freeze", text: "FOCA detects when you're overwhelmed and simplifies the next move." },
  { title: "Zero-judgment guidance", text: "No lectures or guilt. Just bite-sized steps tuned to your energy." },
  { title: "Action over planning", text: "Every chat ends with one micro-action you can do in under 2 minutes." },
];

export function CoachSection() {
  return (
    <section id="coaching" className="bg-brand-tint py-20 border-t border-border/60">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-card px-3.5 py-1 text-xs font-bold text-brand shadow-xs">
          <Sparkles className="size-3.5" aria-hidden="true" />
          <span>INTERACTIVE AI BODY DOUBLE</span>
        </div>
        <h2 className="mt-3 text-3xl font-extrabold text-foreground leading-tight sm:text-4xl">
          Your personal focus partner when your brain feels stuck
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm text-foreground/80 sm:text-base">
          Type or speak what&apos;s blocking you. FOCA cuts through the noise and gives you one clear micro-step in seconds.
        </p>

        {/* simple chat card */}
        <div className="mx-auto mt-10 max-w-md rounded-3xl border border-border/80 bg-card p-6 text-left shadow-soft">
          <div className="flex items-center gap-3 border-b border-border/60 pb-3">
            <span className="flex size-9 items-center justify-center rounded-full bg-brand text-brand-foreground">
              <Sparkles className="size-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold text-foreground">FOCA Coach</p>
              <p className="text-[11px] text-foreground/70">Online • Ready to unstick you</p>
            </div>
          </div>

          <div className="mt-5 space-y-3">
            <p className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-brand px-4 py-2.5 text-xs font-medium leading-relaxed text-brand-foreground">
              I have 4 emails to write and a report due, but I&apos;ve been staring at my phone for an hour.
            </p>
            <p className="max-w-[85%] rounded-2xl rounded-bl-md bg-secondary px-4 py-2.5 text-xs font-medium leading-relaxed text-foreground">
              Let&apos;s freeze the report for now. For email #1: open a draft and type just the subject line. I&apos;m right here with you.
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-6 text-left sm:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="rounded-2xl border border-border/60 bg-card p-4 shadow-xs">
              <p className="text-sm font-bold text-foreground">{f.title}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-foreground/75">{f.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <a
            href="https://Focaai.ai.studio"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-brand px-7 py-4 text-sm font-bold text-brand-foreground shadow-float transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Start 3-day free trial <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
