import type { ReactNode } from "react";
import TextLink from "../ui/TextLink";

interface AuthPromptProps {
  text: string;
  linkLabel: ReactNode;
  to: string;
  className?: string;
}

/** Línea inferior tipo "¿No tienes una cuenta? Regístrate." */
export default function AuthPrompt({
  text,
  linkLabel,
  to,
  className = "",
}: AuthPromptProps) {
  return (
    <p className={`text-base text-[#636363] ${className}`}>
      {text} <TextLink to={to}>{linkLabel}</TextLink>.
    </p>
  );
}
