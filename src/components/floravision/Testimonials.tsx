import { SectionTitle } from "./SectionTitle";
import { TestimonialCard } from "./TestimonialCard";
import a1 from "@/assets/avatar1.jpg";
import a2 from "@/assets/avatar2.jpg";
import a3 from "@/assets/avatar3.jpg";

const reviews = [
  {
    name: "Shelly Russel",
    avatar: a1,
    rating: 5,
    quote:
      "Just got my cards on some absolutely awesome plants, and I couldn't be happier!",
  },
  {
    name: "Lula Rolfson",
    avatar: a2,
    rating: 5,
    quote:
      "Each new variety is its own unique adventure, and I'm constantly amazed by the colors, textures, and growth of my plants. They make such a huge difference in my home.",
  },
  {
    name: "Carol Huels",
    avatar: a3,
    rating: 5,
    quote:
      "It's like bringing a little piece of nature indoors. Worth the investment — my plant collection has never looked better.",
  },
];

export function Testimonials() {
  return (
    <section
      id="reviews"
      className="py-20 sm:py-24"
      aria-labelledby="reviews-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex justify-center pb-12">
          <h2 id="reviews-title" className="sr-only">
            Customer Review
          </h2>
          <SectionTitle>Customer Review</SectionTitle>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <TestimonialCard key={r.name} {...r} />
          ))}
        </div>
      </div>
    </section>
  );
}
