import { Link } from "react-router-dom";
import LinkButton from "../ui/LinkButton";
import Logo from "../ui/Logo";

const navLinks = [
  { label: "Comida", href: "#comida" },
  { label: "Cómo funciona", href: "#como-funciona" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#E6EDFC] bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6">
        <Logo />

        <nav aria-label="Principal" className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-base text-[#4A5A80] hover:text-[#0E1B3D]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <Link
            to="/registro"
            className="text-base font-semibold text-[#0E1B3D] underline-offset-4 hover:underline"
          >
            Regístrate
          </Link>
          <LinkButton to="/login" size="sm">
            Iniciar sesión
          </LinkButton>
        </div>
      </div>
    </header>
  );
}