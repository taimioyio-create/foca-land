import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "Is FOCA a substitute for ADHD therapy or medication?",
    answer: "No. FOCA is an executive-function support tool and AI coach designed specifically to help with daily task breakdown and momentum. It is meant to complement professional medical care, cognitive behavioral therapy (CBT), or coaching — never to replace medical diagnosis, prescriptions, or psychiatric treatment.",
  },
  {
    question: "How does the 3-day free trial work?",
    answer: "You get 100% full access to all FOCA Pro coaching features for 3 full days. We do not require a credit card to start the trial, so you will never be hit with unexpected charges. At the end of 3 days, you can choose to upgrade to Pro ($6.99/mo billed annually or $9.99/mo monthly) or continue on the basic plan.",
  },
  {
    question: "What platforms and devices does FOCA support?",
    answer: "FOCA runs seamlessly in any modern web browser on Mac, Windows, Chromebook, iOS, and Android. You can also save it as a Progressive Web App (PWA) directly to your iPhone or Android home screen for instant, 1-tap coaching when you're feeling stuck.",
  },
  {
    question: "How is my personal data and chat privacy protected?",
    answer: "Your privacy is paramount. All your coaching conversations, tasks, and notes are encrypted in transit and at rest. We never sell your personal information or use your private entries to train public AI models.",
  },
  {
    question: "Why does FOCA work better for ADHD brains than regular to-do apps?",
    answer: "Standard to-do apps present huge, static lists of tasks that trigger executive overload and guilt. FOCA actively interacts with you to shrink daunting projects into tiny, bite-sized micro-steps, offers gentle body-double prompts, and focuses on dopamine-safe momentum rather than streak pressure.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="bg-card py-20 border-t border-border/60">
      <div className="mx-auto max-w-4xl px-6">
        <div className="text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3.5 py-1 text-xs font-bold text-brand">
            <HelpCircle className="size-3.5" aria-hidden="true" />
            <span>HONEST ANSWERS</span>
          </div>
          <h2 className="mt-3 text-3xl font-extrabold text-foreground sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-foreground/75 sm:text-base">
            Everything you need to know about FOCA, privacy, and how it supports your brain.
          </p>
        </div>

        <div className="mt-12 space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const contentId = `faq-answer-${index}`;
            const headerId = `faq-header-${index}`;

            return (
              <div
                key={index}
                className="panel border-border/80 transition-colors bg-card overflow-hidden"
              >
                <h3>
                  <button
                    id={headerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={contentId}
                    onClick={() => toggle(index)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left text-sm font-bold text-foreground transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`size-4 shrink-0 text-brand transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={contentId}
                    role="region"
                    aria-labelledby={headerId}
                    className="px-5 pb-5 text-xs sm:text-sm leading-relaxed text-foreground/80 border-t border-border/40 pt-3"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
