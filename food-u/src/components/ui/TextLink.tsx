import { Link, type LinkProps } from "react-router-dom";

/** Enlace de React Router con el estilo de texto del sistema. */
export default function TextLink({ className = "", ...props }: LinkProps) {
  return (
    <Link
      className={`text-black underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none ${className}`}
      {...props}
    />
  );
}
