import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SectionTitle } from "./SectionTitle";
import o2 from "@/assets/o2-plant.png";
import aglaonema from "@/assets/aglaonema.png";
import sansevieria from "@/assets/sansevieria.png";

const slides = [
  {
    image: o2,
    alt: "Variegated Aglaonema O2 plant",
    title: "We Have Small And Best O",
    subtitle: " Plants Collection\u2019s",
    blurb1:
      "Oxygen-producing plants, often referred to as \u201cO2 plants,\u201d are those that release oxygen into the atmosphere through the process of photosynthesis.",
    blurb2:
      "Many plants can help filter out pollutants and toxins from the air, such as formaldehyde, benzene, and trichloroethylene. This makes the air cleaner and healthier to breathe.",
  },
  {
    image: aglaonema,
    alt: "Aglaonema indoor plant",
    title: "Aglaonema — Air Purifier O",
    subtitle: " Champion",
    blurb1:
      "The Aglaonema, or Chinese Evergreen, is one of the most efficient indoor oxygen producers, thriving even in low-light conditions.",
    blurb2:
      "Its vibrant, patterned foliage adds beauty while continuously refreshing the air in your home or office, reducing stress and boosting focus.",
  },
  {
    image: sansevieria,
    alt: "Sansevieria snake plant",
    title: "Sansevieria — Night-Time O",
    subtitle: " Powerhouse",
    blurb1:
      "Unlike most plants, Sansevieria (Snake Plant) continues to release oxygen at night, making it the perfect bedroom companion.",
    blurb2:
      "Extremely low-maintenance and drought-tolerant, it filters toxins like xylene, toluene, and benzene, dramatically improving indoor air quality.",
  },
];

export function BestO2() {
  const [page, setPage] = useState(0);
  const total = slides.length;
  const slide = slides[page];

  return (
    <section id="o2" className="py-20 sm:py-24" aria-labelledby="o2-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex justify-center pb-12">
          <h2 id="o2-title" className="sr-only">
            Our Best O2
          </h2>
          <SectionTitle>Our Best o2</SectionTitle>
        </div>

        <article className="glass-card grid grid-cols-1 items-center gap-6 overflow-hidden rounded-[2.2rem] px-5 py-6 sm:px-8 sm:py-7 md:grid-cols-[0.95fr_1.05fr]">
          <div className="relative">
            <img
              src={slide.image}
              alt={slide.alt}
              width={900}
              height={900}
              loading="lazy"
              className="mx-auto h-72 w-auto object-contain drop-shadow-[0_28px_28px_rgba(0,0,0,0.52)] animate-float sm:h-96"
            />
          </div>
          <div>
            <h3 className="font-display max-w-[18ch] text-[1.7rem] font-medium leading-[1.2] text-foreground sm:text-[2rem]">
              {slide.title}
              <sub>2</sub>
              {slide.subtitle}
            </h3>
            <p className="mt-4 max-w-[42ch] text-[0.78rem] leading-[1.45] text-foreground/74 sm:text-[0.8rem]">
              {slide.blurb1}
            </p>
            <p className="mt-3 max-w-[42ch] text-[0.78rem] leading-[1.45] text-foreground/74 sm:text-[0.8rem]">
              {slide.blurb2}
            </p>
            <div className="mt-6 flex items-center justify-between gap-4">
              <button
                type="button"
                className="inline-flex h-9 items-center gap-2 rounded-sm border border-white/30 px-4 text-[0.72rem] font-normal text-foreground transition-colors hover:bg-white/6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                Explore
                <ArrowRight className="h-4 w-4" />
              </button>
              <div className="flex items-center gap-2">
                <button
                  aria-label="Previous"
                  onClick={() => setPage((p) => (p - 1 + total) % total)}
                  className="grid h-8 w-8 place-items-center rounded-full border border-white/15 text-foreground/85 hover:bg-white/6 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  aria-label="Next"
                  onClick={() => setPage((p) => (p + 1) % total)}
                  className="grid h-8 w-8 place-items-center rounded-full border border-white/15 text-foreground/85 hover:bg-white/6 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </article>

        <div
          className="mt-6 flex justify-center gap-2"
          role="tablist"
          aria-label="O2 carousel pagination"
        >
          {Array.from({ length: total }).map((_, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={i === page}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setPage(i)}
              className={`h-1.5 rounded-full transition-all ${i === page ? "w-4 bg-foreground" : "w-2 bg-white/35"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
