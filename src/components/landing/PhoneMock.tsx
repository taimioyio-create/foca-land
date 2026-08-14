import { Home, ListChecks, MessageCircle, Flame, User, Plus, Flame as Fire } from "lucide-react";

const tabs = [
  { i: <Home className="size-4" />, l: "Home", a: true },
  { i: <ListChecks className="size-4" />, l: "Tasks" },
  { i: <MessageCircle className="size-4" />, l: "Coach" },
  { i: <Flame className="size-4" />, l: "Streak" },
  { i: <User className="size-4" />, l: "Profile" },
];

const bars = [30, 55, 72, 45, 88, 40, 60];

export function PhoneMock({ className = "" }: { className?: string }) {
  return (
    <div className={`phone-float mx-auto w-[280px] ${className}`}>
      {/* iPhone frame */}
      <div className="relative rounded-[3rem] border-[3px] border-black/10 bg-foreground p-[10px] shadow-float">
        {/* side buttons */}
        <span className="absolute -left-[3px] top-28 h-12 w-[3px] rounded-full bg-foreground/60" />
        <span className="absolute -right-[3px] top-32 h-16 w-[3px] rounded-full bg-foreground/60" />

        <div className="relative overflow-hidden rounded-[2.5rem] bg-brand-tint">
          {/* dynamic island */}
          <div className="absolute left-1/2 top-2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-foreground" />

          {/* status bar */}
          <div className="flex items-center justify-between px-5 pb-1 pt-3 text-[9px] font-bold text-foreground/70">
            <span>9:41</span>
            <span className="tracking-tighter">▮▮▮ ▮</span>
          </div>

          <div className="px-4 pb-3 pt-4">
            <div className="phone-in flex items-center justify-between" style={{ animationDelay: "0.05s" }}>
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Good morning
                </p>
                <p className="text-sm font-extrabold">Hi Salman 👋</p>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="rounded-full bg-brand-soft px-2 py-0.5 text-[9px] font-bold text-brand">
                  25 XP
                </span>
                <div className="size-6 rounded-full bg-gradient-to-br from-brand to-warm" />
              </div>
            </div>

            {/* focus card */}
            <div
              className="phone-in mt-3 rounded-2xl bg-brand p-4 text-center text-brand-foreground shadow-float"
              style={{ animationDelay: "0.18s" }}
            >
              <div className="mx-auto flex size-8 items-center justify-center rounded-full bg-brand-foreground/20">
                <Fire className="size-4 animate-pulse-soft" />
              </div>
              <p className="mt-2 text-[11px] font-bold">Today's focus task</p>
              <p className="text-[10px] opacity-80">Write 1 page — 15 min sprint</p>
              <div className="mt-3 inline-flex items-center gap-1 rounded-xl bg-card px-3 py-1.5 text-[10px] font-bold text-brand">
                <Plus className="size-3" /> Start now
              </div>
            </div>

            {/* stats */}
            <div className="mt-3 grid grid-cols-3 gap-2 text-center">
              {[
                { v: "7", l: "Streak", c: "text-warm", bg: "bg-warm-soft" },
                { v: "6", l: "Done", c: "text-success", bg: "bg-success/15" },
                { v: "72%", l: "Momentum", c: "text-brand", bg: "bg-brand-soft" },
              ].map((s, i) => (
                <div
                  key={s.l}
                  className={`phone-in rounded-xl ${s.bg} py-2`}
                  style={{ animationDelay: `${0.3 + i * 0.08}s` }}
                >
                  <p className={`text-sm font-extrabold ${s.c}`}>{s.v}</p>
                  <p className="text-[7px] font-bold uppercase tracking-wide text-muted-foreground">
                    {s.l}
                  </p>
                </div>
              ))}
            </div>

            {/* chart */}
            <div
              className="phone-in mt-3 rounded-2xl border border-border bg-card p-3"
              style={{ animationDelay: "0.55s" }}
            >
              <p className="text-[8px] font-bold uppercase tracking-widest text-muted-foreground">
                This week
              </p>
              <div className="mt-2 flex h-14 items-end gap-1.5">
                {bars.map((h, i) => (
                  <div
                    key={i}
                    className="bar-grow flex-1 rounded-full bg-brand"
                    style={{ height: `${h}%`, animationDelay: `${0.6 + i * 0.07}s` }}
                    aria-hidden
                  />
                ))}
              </div>
            </div>
          </div>

          {/* tab bar */}
          <div className="flex items-center justify-between border-t border-border bg-card px-4 pb-4 pt-2">
            {tabs.map((t) => (
              <div
                key={t.l}
                className={`flex flex-col items-center gap-1 ${t.a ? "text-brand" : "text-muted-foreground"}`}
              >
                <span
                  className={`flex size-7 items-center justify-center rounded-full ${t.a ? "bg-brand text-brand-foreground" : ""}`}
                >
                  {t.i}
                </span>
                <span className="text-[7px] font-bold uppercase">{t.l}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
