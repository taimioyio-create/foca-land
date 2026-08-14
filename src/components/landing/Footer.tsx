import { Hexagon, Instagram, Twitter, Linkedin, Github } from "lucide-react";

const productLinks = [
  { label: "Features", href: "#features" },
  { label: "Coaching", href: "#coaching" },
  { label: "Pricing", href: "#pricing" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

const companyLinks = [
  { label: "About FOCA", href: "#coaching" },
  { label: "ADHD Principles", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#faq" },
];

const resourceLinks = [
  { label: "FAQ & Help", href: "#faq" },
  { label: "Privacy Policy", href: "#faq" },
  { label: "Terms of Service", href: "#faq" },
];

const socials = [
  { icon: <Instagram className="size-4" />, label: "Instagram", href: "#" },
  { icon: <Twitter className="size-4" />, label: "Twitter", href: "#" },
  { icon: <Linkedin className="size-4" />, label: "LinkedIn", href: "#" },
  { icon: <Github className="size-4" />, label: "GitHub", href: "#" },
];

export function Footer() {
  return (
    <footer className="bg-card pb-8 pt-16 border-t border-border/80">
      <div className="mx-auto max-w-7xl px-6">
        {/* top cta strip */}
        <div className="relative overflow-hidden rounded-3xl bg-brand px-6 py-10 text-brand-foreground sm:px-10 sm:py-12">
          <div className="absolute -right-10 -top-10 size-40 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-10 -left-10 size-40 rounded-full bg-white/10 blur-3xl" />
          <div className="relative flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-2xl font-extrabold sm:text-3xl">Ready to close the starting gap?</h2>
              <p className="mt-2 max-w-md text-sm text-brand-foreground/90">
                Start your 3-day free trial today. No credit card required. Cancel anytime.
              </p>
            </div>
            <a
              href="https://Focaai.ai.studio"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-2xl bg-white px-7 py-4 text-sm font-bold text-brand shadow-soft transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Start 3-day free trial
            </a>
          </div>
        </div>

        {/* links grid */}
        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <Hexagon className="size-6 fill-brand text-brand" aria-hidden="true" />
              <span className="text-xl font-extrabold tracking-tight text-foreground">FOCA</span>
              <span className="rounded-full bg-brand-soft px-3 py-1 text-xs font-bold text-brand">
                ADHD AI Coach
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-foreground/80">
              Your ADHD-friendly AI coach for focus, clarity, and action. Break tasks into tiny micro-steps and build momentum without guilt.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex size-9 items-center justify-center rounded-xl border border-border bg-card text-foreground/80 transition-colors hover:border-brand hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-foreground/70">Product</p>
            <ul className="mt-4 space-y-3">
              {productLinks.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-sm font-medium text-foreground/85 transition-colors hover:text-brand">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-foreground/70">Company</p>
            <ul className="mt-4 space-y-3">
              {companyLinks.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-sm font-medium text-foreground/85 transition-colors hover:text-brand">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-foreground/70">Resources</p>
            <ul className="mt-4 space-y-3">
              {resourceLinks.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-sm font-medium text-foreground/85 transition-colors hover:text-brand">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-xs sm:text-sm text-foreground/70 sm:flex-row">
          <p>© {new Date().getFullYear()} FOCA AI Coach. Designed for ADHD &amp; executive dysfunction.</p>
          <div className="flex gap-6">
            <a href="#faq" className="transition-colors hover:text-brand">Privacy Policy</a>
            <a href="#faq" className="transition-colors hover:text-brand">Terms of Service</a>
            <a href="#faq" className="transition-colors hover:text-brand">Data &amp; Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
