import { ChevronDown } from "lucide-react";

const focusAreas = [
  { l: "Study", v: 48 },
  { l: "Work", v: 30 },
  { l: "Health", v: 12 },
  { l: "Personal", v: 10 },
];

export function Progress() {
  return (
    <section id="progress" className="bg-card py-16 border-b border-border/40">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-center text-2xl font-extrabold text-foreground sm:text-3xl">
          Track visual progress without dopamine crashes
        </h2>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {/* Focus score */}
          <div className="panel p-6 border-border/80">
            <p className="text-sm font-bold text-foreground">Focus Score</p>
            <div className="mt-3 flex items-end gap-3">
              <span className="text-4xl font-extrabold text-brand">72%</span>
              <span className="pb-1 text-xs font-bold text-foreground/75">
                Steady momentum!
              </span>
            </div>
            <div className="mt-6">
              <svg viewBox="0 0 300 120" className="h-32 w-full" role="img" aria-label="Focus score trend chart showing upward progress">
                {[0, 1, 2, 3, 4].map((i) => (
                  <line
                    key={i}
                    x1="24"
                    x2="296"
                    y1={12 + i * 24}
                    y2={12 + i * 24}
                    stroke="var(--color-border)"
                    strokeWidth="1"
                  />
                ))}
                {["100", "75", "50", "25", "0"].map((t, i) => (
                  <text key={t} x="0" y={16 + i * 24} fontSize="9" fill="oklch(0.35 0.04 288)">
                    {t}
                  </text>
                ))}
                <polyline
                  points="40,92 82,84 124,88 166,60 208,66 250,40 288,26"
                  fill="none"
                  stroke="var(--color-brand)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <polygon
                  points="40,92 82,84 124,88 166,60 208,66 250,40 288,26 288,108 40,108"
                  fill="var(--color-brand)"
                  opacity="0.12"
                />
                <circle cx="288" cy="26" r="4" fill="var(--color-brand)" />
              </svg>
              <div className="flex justify-between pl-6 pr-1 text-[10px] font-bold text-foreground/70">
                {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
                  <span key={i}>{d}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Task completion */}
          <div className="panel p-6 border-border/80">
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold text-foreground">Micro-Steps Completed</p>
              <span className="flex items-center gap-1 rounded-lg bg-secondary px-2 py-1 text-[10px] font-bold text-foreground/80">
                This Week <ChevronDown className="size-3" aria-hidden="true" />
              </span>
            </div>
            <div className="mt-3 flex items-end gap-2">
              <span className="text-4xl font-extrabold text-brand">68%</span>
              <span className="pb-1 text-xs font-bold text-success">+12% from last week</span>
            </div>
            <div className="mt-6 flex items-center gap-6">
              <div
                className="relative size-28 shrink-0 rounded-full"
                style={{
                  background:
                    "conic-gradient(var(--color-brand) 0 68%, var(--color-brand-soft) 68% 92%, oklch(0.9 0.03 20) 92% 100%)",
                }}
              >
                <div className="absolute inset-[14px] rounded-full bg-card" />
              </div>
              <ul className="space-y-2 text-xs font-semibold">
                {[
                  { l: "Completed", v: 17, c: "bg-brand" },
                  { l: "In Progress", v: 6, c: "bg-brand-soft" },
                  { l: "Paused", v: 2, c: "bg-destructive/60" },
                ].map((r) => (
                  <li key={r.l} className="flex items-center gap-2">
                    <span className={`size-2.5 rounded-full ${r.c}`} />
                    <span className="w-20 text-foreground/80">{r.l}</span>
                    <span className="text-foreground font-bold">{r.v}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Focus areas */}
          <div className="panel p-6 border-border/80">
            <p className="text-sm font-bold text-foreground">Top Focus Categories</p>
            <ul className="mt-6 space-y-5">
              {focusAreas.map((f) => (
                <li key={f.l}>
                  <p className="text-xs font-bold text-foreground/80">{f.l}</p>
                  <div className="mt-2 flex items-center gap-3">
                    <div className="h-2.5 flex-1 rounded-full bg-brand-soft">
                      <div
                        className="h-full rounded-full bg-brand"
                        style={{ width: `${(f.v / 48) * 100}%` }}
                      />
                    </div>
                    <span className="w-9 text-right text-xs font-bold text-foreground">{f.v}%</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
