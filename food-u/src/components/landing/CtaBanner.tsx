import LinkButton from "../ui/LinkButton";
import { displayClass } from "../ui/typography";
import { VENDOR_REGISTER_PATH } from "../../data/landing";
import latte from "../../assets/hero-latte.png";

export default function CtaBanner() {
  return (
    <section className="bg-white px-6 pb-20">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-[#0E1B3D] px-8 py-14 md:px-16 md:py-20">
        <div className="relative z-10 max-w-md">
          <h2 className={`${displayClass} text-3xl text-white md:text-4xl`}>
            Únete a FOOD-U
          </h2>
          <p className="mt-4 text-lg text-[#CBD9F8]">
            Regístrate para ver qué puestos están disponibles, o da de alta el tuyo.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <LinkButton to="/registro" variant="light">
              Crear cuenta
            </LinkButton>
            <LinkButton to={VENDOR_REGISTER_PATH} variant="ghostLight">
              Registrar mi puesto
            </LinkButton>
          </div>
        </div>

        <img
          src={latte}
          alt=""
          aria-hidden
          className="pointer-events-none absolute -bottom-24 -right-10 hidden w-[26rem] sm:block"
        />
      </div>
    </section>
  );
}