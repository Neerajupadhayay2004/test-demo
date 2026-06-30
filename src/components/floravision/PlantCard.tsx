import { ShoppingBag } from "lucide-react";

export interface PlantCardProps {
  image: string;
  name: string;
  description: string;
  price: string;
}

export function PlantCard({ image, name, description, price }: PlantCardProps) {
  return (
    <article className="group relative transition-transform duration-500 hover:-translate-y-1.5">
      <div className="glass-card flex min-h-[480px] flex-col overflow-hidden rounded-[2.2rem] px-6 pb-6 pt-8 sm:min-h-[540px]">
        <div className="relative flex h-[260px] items-center justify-center rounded-2xl bg-gradient-to-b from-white/5 to-transparent p-4 sm:h-[290px]">
          <img
            src={image}
            alt={name}
            width={640}
            height={640}
            loading="lazy"
            className="pointer-events-none max-h-full w-auto object-contain drop-shadow-[0_32px_32px_rgba(0,0,0,0.6)] transition-transform duration-500 group-hover:scale-[1.08]"
          />
        </div>
        <div className="mt-5 flex flex-1 flex-col px-2">
          <h3 className="font-display text-[1.25rem] font-normal text-foreground sm:text-[1.35rem]">
            {name}
          </h3>
          <p className="mt-3 max-w-[22ch] text-[0.8rem] leading-[1.6] text-foreground/80 sm:text-[0.85rem]">
            {description}
          </p>
          <div className="mt-auto flex items-end justify-between gap-4 pt-6">
            <span className="text-[2.1rem] font-light text-foreground sm:text-[2.25rem]">
              {price}
            </span>
            <button
              type="button"
              aria-label={`Add ${name} to cart`}
              className="grid h-14 w-14 shrink-0 place-items-center rounded-[1.15rem] border border-white/30 text-foreground/85 transition-colors hover:bg-white/6 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <ShoppingBag className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
