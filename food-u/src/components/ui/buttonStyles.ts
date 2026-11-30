export type ButtonVariant = "primary" | "outline" | "light" | "ghostLight";
export type ButtonSize = "md" | "sm";

const base =
  "inline-flex items-center justify-center rounded-lg font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B87E6]";

const sizes: Record<ButtonSize, string> = {
  md: "h-11 px-6 text-base",
  sm: "h-10 px-5 text-base",
};

const variants: Record<ButtonVariant, string> = {
  primary: "bg-[#5B87E6] text-white hover:bg-[#3F6AD0]",
  outline: "border border-[#5B87E6] text-[#2D54B8] hover:bg-[#E6EDFC]",
  light: "bg-white text-[#0E1B3D] hover:bg-[#E6EDFC]",
  ghostLight: "border border-white/40 text-white hover:bg-white/10",
};

/** Clases de botón para <Link> o <a>. */
export function buttonClass(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  extra = ""
) {
  return `${base} ${sizes[size]} ${variants[variant]} ${extra}`.trim();
}
