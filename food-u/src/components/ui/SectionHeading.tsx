import { displayClass } from "./typography";

interface SectionHeadingProps {
  title: string;
  description?: string;
  className?: string;
}

export default function SectionHeading({
  title,
  description,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={className}>
      <h2 className={`${displayClass} text-3xl text-[#0E1B3D] md:text-4xl`}>
        {title}
      </h2>
      {description && (
        <p className="mt-3 max-w-xl text-lg text-[#4A5A80]">{description}</p>
      )}
    </div>
  );
}
