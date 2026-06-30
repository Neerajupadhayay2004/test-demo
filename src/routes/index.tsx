import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/floravision/Navbar";
import { Hero } from "@/components/floravision/Hero";
import { Trending } from "@/components/floravision/Trending";
import { TopSelling } from "@/components/floravision/TopSelling";
import { Testimonials } from "@/components/floravision/Testimonials";
import { BestO2 } from "@/components/floravision/BestO2";
import { Footer } from "@/components/floravision/Footer";
import heroPlant from "@/assets/hero-plant.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FloraVision — Earth's Exhale" },
      {
        name: "description",
        content:
          "FloraVision brings lush, healthy plants to your home and workspace — trending picks, top sellers, and oxygen-producing collections.",
      },
      { property: "og:title", content: "FloraVision — Earth's Exhale" },
      {
        property: "og:description",
        content: "Curated indoor plants delivered to your door.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <Navbar />
      <main>
        <div className="relative isolate overflow-hidden">
          <img
            src={heroPlant}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 -z-10 h-full w-auto max-w-none -translate-x-1/2 object-cover object-center opacity-95"
          />
          <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-background via-background/55 to-background/20" />
          <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-background to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-56 bg-gradient-to-b from-transparent to-background" />
          <Hero />
          <Trending />
        </div>
        <TopSelling />
        <Testimonials />
        <BestO2 />
      </main>
      <Footer />
    </div>
  );
}
