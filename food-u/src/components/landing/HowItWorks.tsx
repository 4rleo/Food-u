import { useState } from "react";
import { roles, stepsByRole, type RoleId } from "../../data/landing";
import SectionHeading from "../ui/SectionHeading";
import Tabs from "../ui/Tabs";
import coffee from "../../assets/about-coffee.jpg";

export default function HowItWorks() {
  const [role, setRole] = useState<RoleId>("comensal");

  return (
    <section id="como-funciona" className="scroll-mt-20 bg-white py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2">
        <img
          src={coffee}
          alt="Café con latte art junto a granos de café derramados sobre un periódico"
          loading="lazy"
          className="aspect-[4/5] w-full rounded-2xl object-cover object-[30%_30%]"
        />

        <div>
          <SectionHeading
            title="Cómo funciona"
            description="Elige cómo vas a usar FOOD-U."
          />

          <div className="mt-8">
            <Tabs
              tabs={roles}
              value={role}
              onChange={setRole}
              label="Tipo de usuario"
            >
              <ol className="space-y-7">
                {stepsByRole[role].map((step, i) => (
                  <li key={step.title} className="flex gap-5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#E6EDFC] text-lg font-semibold text-[#2D54B8]">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-xl font-semibold text-[#0E1B3D]">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-[#4A5A80]">{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Tabs>
          </div>

          <p className="mt-8 text-sm text-[#4A5A80]">
            FOOD-U valida las cuentas internamente: no consulta los sistemas
            oficiales del IPN ni de ESCOM.
          </p>
        </div>
      </div>
    </section>
  );
}