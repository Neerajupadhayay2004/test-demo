import { SectionTitle } from "./SectionTitle";
import { PlantCard } from "./PlantCard";
import aglaonema from "@/assets/aglaonema.png";
import plantain from "@/assets/plantain.png";
import cactus from "@/assets/cactus.png";
import monstera from "@/assets/monstera.png";
import sansevieria from "@/assets/sansevieria.png";
import agave from "@/assets/agave.png";

const plants = [
  {
    image: aglaonema,
    name: "Aglaonema plant",
    description:
      "The Aglaonema plant, commonly known as Chinese Evergreen, is known for its attractive foliage and ease of care.",
    price: "Rs. 300/-",
  },
  {
    image: plantain,
    name: "Plantain Lilies",
    description:
      "Hostas are primarily grown for their lush, decorative leaves, which come in a wide variety of shapes, sizes.",
    price: "Rs. 380/-",
  },
  {
    image: cactus,
    name: "Cactus",
    description:
      "It is known for their ability to thrive in arid environments.",
    price: "Rs. 259/-",
  },
  {
    image: monstera,
    name: "Swiss cheese Plant",
    description:
      "It is a popular tropical houseplant known for its distinctive, perforated leaves.",
    price: "Rs. 400/-",
  },
  {
    image: sansevieria,
    name: "Sansevioria plant",
    description:
      "It is a popular indoor plant admired for its striking appearance and low-maintenance nature.",
    price: "Rs. 450/-",
  },
  {
    image: agave,
    name: "Agave plant",
    description:
      "The Agave plant is a genus of succulents popular known for its striking rosette of thick, fleshy leaves.",
    price: "Rs. 359/-",
  },
];

export function TopSelling() {
  return (
    <section
      id="top-selling"
      className="py-20 sm:py-24"
      aria-labelledby="top-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex justify-center pb-12">
          <h2 id="top-title" className="sr-only">
            Our Top Selling Plants
          </h2>
          <SectionTitle>Our Top Selling Plants</SectionTitle>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {plants.map((p) => (
            <PlantCard key={p.name} {...p} />
          ))}
        </div>
      </div>
    </section>
  );
}
