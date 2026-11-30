import { Link } from "react-router-dom";
import Logo from "../ui/Logo";

export default function SiteFooter() {
  return (
    <footer className="border-t border-[#E6EDFC] bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 py-10 md:flex-row">
        <Logo />
        <nav aria-label="Cuenta" className="flex gap-6 text-[#4A5A80]">
          <Link to="/login" className="hover:text-[#0E1B3D]">
            Iniciar sesión
          </Link>
          <Link to="/registro" className="hover:text-[#0E1B3D]">
            Regístrate
          </Link>
        </nav>
        <p className="text-sm text-[#4A5A80]">
          © {new Date().getFullYear()} FOOD-U
        </p>
      </div>
    </footer>
  );
}
