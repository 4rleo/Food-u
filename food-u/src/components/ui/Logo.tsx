import { Link } from "react-router-dom";
import logo from "../../assets/logo.png";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link to="/" className={`flex items-center gap-3 ${className}`}>
      <img src={logo} alt="" className="h-10 w-auto" />
      <span className="text-2xl font-black tracking-tight text-[#0E1B3D]">
        FOOD-U
      </span>
    </Link>
  );
}
