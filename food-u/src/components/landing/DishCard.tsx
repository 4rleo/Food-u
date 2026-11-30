import type { FoodCategory } from "../../data/landing";

interface DishCardProps extends Omit<FoodCategory, "id"> {
  className?: string;
}

/** Foto a sangre con el nombre de la categoría sobre un degradado. */
export default function DishCard({
  name,
  description,
  image,
  imageAlt,
  imagePosition = "object-center",
  className = "",
}: DishCardProps) {
  return (
    <figure className={`relative overflow-hidden rounded-2xl bg-[#CBD9F8] ${className}`}>
      <img
        src={image}
        alt={imageAlt}
        loading="lazy"
        className={`absolute inset-0 h-full w-full object-cover ${imagePosition}`}
      />
      <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0E1B3D]/85 to-transparent p-5 pt-20 text-white">
        <p className="text-xl font-semibold">{name}</p>
        <p className="mt-1 text-sm text-[#E6EDFC]">{description}</p>
      </figcaption>
    </figure>
  );
}