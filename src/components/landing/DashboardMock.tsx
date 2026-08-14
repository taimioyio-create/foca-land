import {
  Home,
  ListChecks,
  MessageCircle,
  Flame,
  BarChart3,
  User,
  Settings,
  HelpCircle,
  Zap,
  Plus,
  CircleCheck,
  Gauge,
} from "lucide-react";

const bars = [
  { d: "S", h: 30 },
  { d: "M", h: 55 },
  { d: "T", h: 72 },
  { d: "W", h: 45 },
  { d: "T", h: 88 },
  { d: "F", h: 22 },
  { d: "S", h: 12 },
];

function Stat({
  icon,
  value,
  label,
  tone,
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
  tone: string;
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <div className={`flex size-7 items-center justify-center rounded-full ${tone}`}>{icon}</div>
      <p className="mt-3 text-2xl font-extrabold leading-none">{value}</p>
      <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </p>
    </div>
  );
}

export function DashboardMock() {
  return (
    <div className="panel overflow-hidden">
      <div className="flex">
        {/* sidebar */}
        <aside className="hidden w-40 shrink-0 flex-col justify-between bg-brand-tint p-4 sm:flex">
          <div className="space-y-1">
            <div className="mb-5 flex size-7 items-center justify-center rounded-lg bg-brand/10 text-brand">
              <Gauge className="size-4" />
            </div>
            <SideItem icon={<Home className="size-3.5" />} label="Home" active />
            <SideItem icon={<ListChecks className="size-3.5" />} label="Tasks" />
            <SideItem icon={<MessageCircle className="size-3.5" />} label="Coach" />
            <SideItem icon={<Flame className="size-3.5" />} label="Streak" />
            <SideItem icon={<BarChart3 className="size-3.5" />} label="Progress" />
            <SideItem icon={<User className="size-3.5" />} label="Profile" />
          </div>
          <div className="space-y-1 pt-8">
            <SideItem icon={<Settings className="size-3.5" />} label="Settings" />
            <SideItem icon={<HelpCircle className="size-3.5" />} label="FAQ" />
            <div className="mt-2 flex items-center gap-2 rounded-lg bg-brand/10 px-2 py-2 text-[11px] font-semibold text-brand">
              <Zap className="size-3.5" /> Upgrade to Pro
            </div>
          </div>
        </aside>

        {/* main */}
        <div className="min-w-0 flex-1 p-5">
          <div className="flex items-center justify-between">
            <p className="text-lg font-bold">Hi Salman 👋</p>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-brand-soft px-2.5 py-1 text-[10px] font-bold text-brand">
                25 XP
              </span>
              <div className="size-7 rounded-full bg-gradient-to-br from-brand to-brand/50" />
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-[1.15fr_1.6fr]">
            <div className="rounded-2xl bg-brand p-5 text-center text-brand-foreground shadow-float">
              <div className="mx-auto flex size-8 items-center justify-center rounded-full bg-brand-foreground/20">
                <User className="size-4" />
              </div>
              <p className="mt-3 text-sm font-bold">No focus task</p>
              <p className="text-[11px] opacity-80">Create a task to get started.</p>
              <div className="mt-4 flex items-center justify-center gap-1 rounded-xl bg-card px-3 py-2 text-xs font-semibold text-brand">
                <Plus className="size-3.5" /> New Task
              </div>
            </div>

            <div>
              <div className="grid grid-cols-3 gap-3">
                <Stat
                  icon={<Flame className="size-4 text-warm" />}
                  value="1"
                  label="Day streak"
                  tone="bg-warm-soft"
                />
                <Stat
                  icon={<CircleCheck className="size-4 text-success" />}
                  value="6"
                  label="Completed"
                  tone="bg-success/15"
                />
                <Stat
                  icon={<Gauge className="size-4 text-brand" />}
                  value="0%"
                  label="Momentum"
                  tone="bg-brand-soft"
                />
              </div>
              <div className="mt-3 flex gap-3">
                <div className="flex-1 rounded-xl bg-warm-soft px-3 py-2.5 text-center text-[11px] font-bold text-warm">
                  ⚡ Emergency Relief
                </div>
                <div className="flex-1 rounded-xl bg-brand-soft px-3 py-2.5 text-center text-[11px] font-bold text-brand">
                  View Logs
                </div>
              </div>
            </div>
          </div>

          <p className="mt-5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
            Today's progress &amp; insights
          </p>

          <div className="mt-3 grid gap-3 sm:grid-cols-[1.4fr_1fr]">
            <div className="rounded-2xl border border-border p-4">
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                Weekly focus momentum
              </p>
              <div className="mt-4 flex h-24 items-end gap-3">
                {bars.map((b, i) => (
                  <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                    <div
                      className="w-2 rounded-full bg-brand"
                      style={{ height: `${b.h}%` }}
                      aria-hidden
                    />
                    <span className="text-[9px] text-muted-foreground">{b.d}</span>

                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-border p-4 text-center">
              <p className="text-left text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                Daily breakdown
              </p>
              <div className="relative mx-auto mt-3 size-24 rounded-full bg-brand-soft">
                <div className="absolute inset-[10px] flex flex-col items-center justify-center rounded-full bg-card">
                  <span className="text-lg font-extrabold text-brand">0%</span>
                  <span className="text-[9px] text-muted-foreground">of daily goal</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SideItem({
  icon,
  label,
  active,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-[11px] font-semibold ${
        active ? "bg-brand-soft text-brand" : "text-muted-foreground"
      }`}
    >
      {icon}
      {label}
    </div>
  );
}
