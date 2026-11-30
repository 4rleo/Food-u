import { categories } from "../../data/landing";
import SectionHeading from "../ui/SectionHeading";
import DishCard from "./DishCard";

export default function PopularDishes() {
  return (
    <section id="comida" className="scroll-mt-20 bg-[#FAFAFA] pb-20 pt-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          title="Qué se come en el campus"
          description="Cada puesto indica su tipo de comida, si está disponible y dónde encontrarlo."
        />

        <div className="mt-10 grid gap-4 md:h-[640px] md:grid-cols-2 md:grid-rows-2">
          {categories.map(({ id, ...category }, i) => (
            <DishCard
              key={id}
              {...category}
              className={
                i === 0 ? "h-96 md:row-span-2 md:h-auto" : "h-72 md:h-auto"
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}