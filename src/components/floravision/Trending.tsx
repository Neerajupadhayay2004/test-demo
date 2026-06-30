import { ArrowRight, ShoppingBag } from "lucide-react";
import { SectionTitle } from "./SectionTitle";
import hosta from "@/assets/hosta.png";
import agaveTeal from "@/assets/agave-teal.png";

type Item = {
  image: string;
  title: string;
  price: string;
  description: string;
  reverse?: boolean;
};

const items: Item[] = [
  {
    image: hosta,
    title: "For Your Desks Decorations",
    price: "Rs. 599/-",
    description:
      "Recently added a beautiful desk decoration plant to my workspace, and it has made such a positive influence.",
  },
  {
    image: agaveTeal,
    title: "For Your Living Room",
    price: "Rs. 399/-",
    description:
      "A perfect small plant that injects a touch of nature and serenity to my space, making it feel more inviting and calming.",
    reverse: true,
  },
];

export function Trending() {
  return (
    <section
      id="trending"
      className="relative py-20 sm:py-24"
      aria-labelledby="trending-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex justify-center pb-12">
          <h2 id="trending-title" className="sr-only">
            Our Trendy Plants
          </h2>
          <SectionTitle>Our Trendy plants</SectionTitle>
        </div>

        <div className="space-y-8">
          {items.map((item) => (
            <article
              key={item.title + item.price}
              className={`glass-card grid grid-cols-1 items-center gap-4 overflow-hidden rounded-[2.2rem] px-5 py-6 sm:px-8 sm:py-7 md:grid-cols-2 ${
                item.reverse ? "md:[&>img]:order-2" : ""
              }`}
            >
              <div className={`relative ${item.reverse ? "md:order-2" : ""}`}>
                <img
                  src={item.image}
                  alt={item.title}
                  width={640}
                  height={640}
                  loading="lazy"
                  className="mx-auto h-64 w-auto object-contain drop-shadow-[0_26px_26px_rgba(0,0,0,0.48)] animate-float sm:h-72"
                />
              </div>
              <div className={item.reverse ? "md:order-1" : ""}>
                <h3 className="font-display text-[1.75rem] font-medium text-foreground sm:text-[2rem]">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-[34ch] text-[0.78rem] leading-[1.45] text-foreground/72 sm:text-[0.8rem]">
                  {item.description}
                </p>
                <p className="mt-4 text-[1.95rem] font-light text-foreground">
                  {item.price}
                </p>
                <div className="mt-5 flex items-center gap-3">
                  <button
                    type="button"
                    className="group inline-flex h-9 items-center gap-2 rounded-sm border border-white/30 px-4 text-[0.72rem] font-normal text-foreground transition-colors hover:bg-white/6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    Explore
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Add to cart"
                    className="grid h-9 w-9 place-items-center rounded-sm border border-white/30 text-foreground transition-colors hover:bg-white/6 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <ShoppingBag className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
