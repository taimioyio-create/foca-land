import { Check } from "lucide-react";

const steps = [
  { 
    img: "/step-1.jpg", 
    fallback: "https://images.unsplash.com/photo-1584447141399-be2999e298c4?auto=format&fit=crop&w=640&q=80",
    label: "Too much to do" 
  },
  { 
    img: "/step-2.jpg", 
    fallback: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=640&q=80",
    label: "Don't know where to start" 
  },
  { 
    img: "/step-3.jpg", 
    fallback: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=640&q=80",
    label: "Take one small step" 
  },
  { 
    img: "/step-4.jpg", 
    fallback: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=640&q=80",
    label: "Feel the progress", 
    done: true 
  },
];

export function Journey() {
  return (
    <section id="journey" className="bg-card py-16 border-b border-border/40">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-center text-2xl font-extrabold text-foreground sm:text-3xl">
          From stuck in paralysis to quiet momentum
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <div key={s.label} className="relative flex flex-col items-center">
              <div className="relative w-full max-w-[280px]">
                <div className="overflow-hidden rounded-3xl border-2 border-border bg-brand-tint shadow-md transition-all duration-300 hover:scale-[1.03] hover:shadow-float">
                  <img
                    src={s.img}
                    alt={s.label}
                    loading="eager"
                    width={640}
                    height={640}
                    onError={(e) => {
                      // Fallback if local asset is not reached
                      if (s.fallback && (e.currentTarget.src !== s.fallback)) {
                        e.currentTarget.src = s.fallback;
                      }
                    }}
                    referrerPolicy="no-referrer"
                    className="aspect-square w-full object-cover sm:h-[240px] lg:h-[250px]"
                  />
                </div>
                {s.done ? (
                  <span className="absolute -right-2.5 -top-2.5 flex size-9 items-center justify-center rounded-full bg-success text-card shadow-md">
                    <Check className="size-5" aria-hidden="true" />
                  </span>
                ) : (
                  <span className="absolute -left-2.5 -top-2.5 flex size-7 items-center justify-center rounded-full bg-brand text-xs font-extrabold text-brand-foreground shadow-sm">
                    {i + 1}
                  </span>
                )}
                <p className="mt-4 text-center text-sm font-bold text-foreground sm:text-base">{s.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
