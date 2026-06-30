import { Star } from "lucide-react";

export interface TestimonialCardProps {
  name: string;
  avatar: string;
  rating: number;
  quote: string;
}

export function TestimonialCard({
  name,
  avatar,
  rating,
  quote,
}: TestimonialCardProps) {
  return (
    <article className="glass-card flex flex-col items-center rounded-3xl p-6 text-center transition-transform duration-500 hover:-translate-y-1">
      <img
        src={avatar}
        alt={`Photo of ${name}`}
        width={64}
        height={64}
        loading="lazy"
        className="h-14 w-14 rounded-full object-cover ring-2 ring-accent/40"
      />
      <h4 className="mt-3 font-display text-lg font-semibold text-foreground">
        {name}
      </h4>
      <div
        className="mt-1 flex items-center gap-0.5 text-accent"
        aria-label={`${rating} out of 5 stars`}
      >
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`h-3.5 w-3.5 ${i < rating ? "fill-current" : "opacity-30"}`}
          />
        ))}
      </div>
      <p className="mt-3 text-xs leading-relaxed text-foreground/70">{quote}</p>
    </article>
  );
}
