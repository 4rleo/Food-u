import FadeIn from "../ui/FadeIn";
import LinkButton from "../ui/LinkButton";
import { displayClass } from "../ui/typography";
import { VENDOR_REGISTER_PATH } from "../../data/landing";
import latte from "../../assets/hero-latte.png";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#FAFAFA]">
      {/* Disco de color detrás de la taza */}
      <div
        aria-hidden
        className="absolute -right-40 top-1/2 h-[640px] w-[640px] -translate-y-1/2 rounded-full bg-[#E6EDFC]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 pb-24 pt-16 md:grid-cols-2 md:pb-32 md:pt-20">
        <FadeIn>
          <h1
            className={`${displayClass} text-4xl leading-tight text-[#0E1B3D] sm:text-5xl lg:text-6xl`}
          >
            Bienvenido a FOOD-U
          </h1>
          <p className="mt-6 max-w-md text-lg text-[#4A5A80]">
            Consulta qué puestos de comida están disponibles en el campus, dónde
            están y qué venden. Regístrate con tu número de boleta para empezar.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <LinkButton to="/registro">Crear cuenta</LinkButton>
            <LinkButton to={VENDOR_REGISTER_PATH} variant="outline">
              Quiero vender
            </LinkButton>
          </div>
        </FadeIn>

        <FadeIn className="mx-auto w-full max-w-md md:max-w-none">
          <img
            src={latte}
            alt="Taza de café con latte art sobre un plato azul grisáceo"
            className="mx-auto w-full max-w-[520px] drop-shadow-[0_24px_30px_rgba(14,27,61,0.18)]"
          />
        </FadeIn>
      </div>
    </section>
  );
}