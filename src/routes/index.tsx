import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/landing/Nav";
import { Hero } from "@/components/landing/Hero";
import { Journey } from "@/components/landing/Journey";
import { Benefits } from "@/components/landing/Benefits";
import { Progress } from "@/components/landing/Progress";
import { CoachSection } from "@/components/landing/CoachSection";
import { Pricing } from "@/components/landing/Pricing";
import { Testimonials } from "@/components/landing/Testimonials";
import { FAQ } from "@/components/landing/FAQ";
import { Footer } from "@/components/landing/Footer";

const title = "FOCA — AI Coach for ADHD, Task Paralysis & Executive Dysfunction";
const description =
  "FOCA is your ADHD-friendly AI coach that breaks overwhelming projects into tiny micro-steps, reduces task paralysis, and builds momentum without guilt or friction.";
const canonicalUrl = "https://foca.app/";
const ogImageUrl = "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&h=630&q=80";

const jsonLdData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "FOCA",
  "operatingSystem": "Web, iOS, Android",
  "applicationCategory": "ProductivityApplication",
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "2180"
  },
  "offers": {
    "@type": "Offer",
    "price": "9.99",
    "priceCurrency": "USD",
    "priceValidUntil": "2027-12-31"
  },
  "description": description
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonicalUrl },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:image", content: ogImageUrl },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: ogImageUrl },
    ],
    links: [
      { rel: "canonical", href: canonicalUrl },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(jsonLdData),
      },
    ],
  }),
  component: Index,
});

function Index() {
  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const clickable = target.closest("a, button") as HTMLElement | null;
      if (!clickable) return;

      const text = (clickable.textContent || "").trim().toLowerCase();

      // Check for Download Now / Download button intent
      if (text.includes("download now") || text === "download" || text.includes("download apk")) {
        e.preventDefault();
        const apkUrl = "https://rffsqtehwbcadnzrrvon.supabase.co/storage/v1/object/public/releases/app-release.apk";
        const link = document.createElement("a");
        link.href = apkUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.setAttribute("download", "app-release.apk");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
      // Check for Try Now / Try Now in Browser button intent
      else if (text.includes("try now") || text.includes("try now in browser")) {
        e.preventDefault();
        window.open("https://Focaai.ai.studio", "_blank", "noopener,noreferrer");
      }
    };

    document.addEventListener("click", handleGlobalClick, true);
    return () => document.removeEventListener("click", handleGlobalClick, true);
  }, []);

  return (
    <main className="min-h-screen bg-card text-foreground">
      <Nav />
      <Hero />
      <Journey />
      <Benefits />
      <Progress />
      <CoachSection />
      <Pricing />
      <Testimonials />
      <FAQ />
      <Footer />
    </main>
  );
}
