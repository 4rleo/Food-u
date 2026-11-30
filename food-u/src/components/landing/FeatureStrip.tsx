import { features } from "../../data/landing";

export default function FeatureStrip() {
  return (
    <section
      aria-label="Qué ofrece FOOD-U"
      className="relative z-10 mx-auto -mt-10 max-w-6xl px-6"
    >
      <ul className="grid gap-6  border border-[#E6EDFC] bg-white p-6 shadow-[0_10px_30px_rgba(14,27,61,0.08)] md:grid-cols-3 md:divide-x md:divide-[#E6EDFC] md:p-8">
        {features.map(({ title, description, Icon }) => (
          <li
            key={title}
            className="flex gap-4 md:px-6 md:first:pl-0 md:last:pr-0"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center  bg-[#E6EDFC] text-[#2D54B8]">
              <Icon className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-lg font-semibold text-[#0E1B3D]">{title}</h3>
              <p className="mt-1 text-[#4A5A80]">{description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}