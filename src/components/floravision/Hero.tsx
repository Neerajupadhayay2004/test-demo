import { Play, ArrowRight, Star, ChevronRight } from "lucide-react";
import aglaonema from "@/assets/aglaonema.png";
import avatar from "@/assets/avatar1.jpg";

export function Hero() {
  return (
    <section id="home" className="relative pt-28 sm:pt-32" aria-label="Hero">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-20 sm:px-6 lg:grid-cols-12 lg:gap-6 lg:pb-32">
        <div className="lg:col-span-7 animate-fade-up">
          <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            Earth&apos;s Exhale
          </h1>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-foreground/75 sm:text-base">
            &quot;Earth&apos;s Exhale&quot; symbolises the purity and vitality
            of the earth&apos;s natural environment and its essential role in
            sustaining life.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              className="group inline-flex items-center gap-2 rounded-md border border-white/40 px-5 py-2.5 text-sm font-normal text-foreground transition-colors hover:bg-white/8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Buy Now
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-2 text-sm font-normal text-foreground/90 transition-colors hover:text-accent"
            >
              <span className="grid h-8 w-8 place-items-center rounded-full border border-white/40 text-foreground">
                <Play className="h-3 w-3 fill-current" />
              </span>
              Live Demo
            </button>
          </div>

          <div className="glass mt-10 flex max-w-xs items-center gap-3 rounded-2xl p-3 animate-float">
            <img
              src={avatar}
              alt="Customer Romio Iquiril"
              width={48}
              height={48}
              loading="lazy"
              className="h-12 w-12 shrink-0 rounded-full object-cover"
            />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-foreground">
                Romio Iquiril
              </p>
              <div className="mt-0.5 flex items-center gap-0.5 text-accent">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3 w-3 fill-current" />
                ))}
              </div>
              <p className="mt-1 text-[11px] leading-snug text-foreground/65">
                Lush, healthy plants delivered straight to my door.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative ml-auto w-full max-w-sm animate-float">
            {/* plant image floats above the card */}
            <img
              src={aglaonema}
              alt="Aglaonema plant"
              width={640}
              height={640}
              loading="lazy"
              className="pointer-events-none absolute left-1/2 -top-10 z-10 h-72 w-auto -translate-x-1/2 object-contain drop-shadow-[0_30px_40px_rgba(0,0,0,0.55)] sm:h-80"
            />
            <div className="glass-card relative overflow-hidden rounded-[2.2rem] px-6 pt-56 pb-7 sm:pt-64">
              <p className="text-xs text-foreground/70">Indoor Plant</p>
              <div className="mt-1 flex items-center justify-between gap-3">
                <h3 className="font-display text-3xl font-medium tracking-tight text-foreground">
                  Aglaonema&nbsp; plant
                </h3>
                <ChevronRight className="h-6 w-6 shrink-0 text-foreground/80" />
              </div>
              <button
                type="button"
                className="mt-5 inline-flex items-center justify-center rounded-lg border border-foreground/70 px-8 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-foreground/10"
              >
                Buy Now
              </button>
              <div className="mt-6 flex items-center gap-2">
                <span className="h-1 w-6 rounded-full bg-foreground/80" />
                <span className="h-1.5 w-1.5 rounded-full bg-foreground/50" />
                <span className="h-1.5 w-1.5 rounded-full bg-foreground/30" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
