import type { ComponentType } from "react";
import { MapPinIcon, ShieldCheckIcon, StoreIcon } from "../components/ui/icons";
import brunch from "../assets/dish-brunch.jpg";
import sandwich from "../assets/dish-sandwich.jpg";
import bowl from "../assets/dish-bowl.jpg";

// Textos provisionales: reemplázalos por el contenido real.

/** TODO: apuntar al registro de vendedor cuando exista. */
export const VENDOR_REGISTER_PATH = "/registro";

export interface Feature {
  title: string;
  description: string;
  Icon: ComponentType<{ className?: string }>;
}

export const features: Feature[] = [
  {
    title: "Puestos y disponibilidad",
    description: "Mira qué puestos están disponibles ahora y qué venden.",
    Icon: StoreIcon,
  },
  {
    title: "Ubicación con hora",
    description:
      "Cada puesto indica dónde está y cuándo actualizó su ubicación. No usamos GPS en tiempo real.",
    Icon: MapPinIcon,
  },
  {
    title: "Cuentas validadas",
    description: "Un administrador revisa cada registro antes de activarlo.",
    Icon: ShieldCheckIcon,
  },
];

export interface FoodCategory {
  id: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
  /** Clase de object-position para el recorte. */
  imagePosition?: string;
}

export const categories: FoodCategory[] = [
  {
    id: "brunch",
    name: "Desayunos y brunch",
    description: "Paninis, bagels y café para empezar el día.",
    image: brunch,
    imageAlt:
      "Vista cenital de un panini con ensalada, un bagel con salmón y dos cafés con leche sobre una mesa de madera",
  },
  {
    id: "sandwiches",
    name: "Sándwiches y antojos",
    description: "Tostados, papas y algo rápido para el descanso.",
    image: sandwich,
    imageAlt: "Sándwich tostado con queso junto a una canasta de papas a la francesa",
    imagePosition: "object-[70%_center]",
  },
  {
    id: "bowls",
    name: "Bowls y bebidas",
    description: "Granola, fruta y café para acompañar.",
    image: bowl,
    imageAlt: "Bowl de granola con fruta y almendras junto a un latte en vaso",
    imagePosition: "object-[70%_center]",
  },
];

export interface Step {
  title: string;
  description: string;
}

export const roles = [
  { id: "comensal", label: "Quiero comer" },
  { id: "vendedor", label: "Quiero vender" },
] as const;

export type RoleId = (typeof roles)[number]["id"];

export const stepsByRole: Record<RoleId, Step[]> = {
  comensal: [
    {
      title: "Regístrate",
      description: "Con tu nombre, número de boleta y correo electrónico.",
    },
    {
      title: "Espera la validación",
      description:
        "Verás si tu cuenta está pendiente, aprobada o rechazada. También te avisamos por correo.",
    },
    {
      title: "Consulta los puestos",
      description:
        "Revisa quién está disponible, qué vende, dónde está y cuándo actualizó su ubicación.",
    },
  ],
  vendedor: [
    {
      title: "Envía tu registro",
      description:
        "Completa tus datos de acceso y los de tu puesto: nombre, categoría de comida, ubicación inicial y horario.",
    },
    {
      title: "Validación administrativa",
      description:
        "Un administrador aprueba o rechaza tu solicitud y te avisa por correo.",
    },
    {
      title: "Gestiona tu puesto",
      description:
        "Da de alta, edita o elimina productos y cambia tu disponibilidad desde tu panel.",
    },
    {
      title: "Actualiza tu ubicación",
      description:
        "Cuando cambies de lugar, escríbelo o selecciónalo. La fecha y hora de actualización se guardan solas.",
    },
  ],
};