import type { ReactNode } from "react";

interface AuthLayoutProps {
  children: ReactNode;
  imageSrc: string;
  imageAlt?: string;
  /**
   * false → formulario a la izquierda, imagen a la derecha (login).
   * true  → imagen a la izquierda, formulario a la derecha (registro).
   * Al cambiar, ambos paneles se deslizan intercambiando lugar.
   */
  isRegister?: boolean;
}

/**
 * Layout dividido 7/5. Debe permanecer montado entre login y registro
 * para que la transición de posición se anime.
 * Por debajo de `lg` la imagen se oculta y el formulario ocupa todo el ancho.
 */
export default function AuthLayout({
  children,
  imageSrc,
  imageAlt = "",
  isRegister = false,
}: AuthLayoutProps) {
  const slide =
    "lg:transition-[left] lg:duration-700 lg:ease-in-out motion-reduce:transition-none";

  return (
    <main className="relative min-h-screen overflow-hidden bg-white">
      <section
        className={`flex min-h-screen px-8 sm:px-12 lg:absolute lg:inset-y-0 lg:min-h-0 lg:w-7/12 lg:overflow-y-auto ${slide} ${
          isRegister ? "lg:left-[41.6667%]" : "lg:left-0"
        }`}
      >
        <div className="m-auto w-full max-w-sm py-12">{children}</div>
      </section>

      <aside
        className={`z-10 hidden lg:absolute lg:inset-y-0 lg:block lg:w-5/12 ${slide} ${
          isRegister ? "lg:left-0" : "lg:left-[58.3333%]"
        }`}
      >
        <img
          src={imageSrc}
          alt={imageAlt}
          aria-hidden={imageAlt === "" ? true : undefined}
          className="h-full w-full object-cover"
        />
      </aside>
    </main>
  );
}
