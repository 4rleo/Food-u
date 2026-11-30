import { Outlet, useLocation, useMatch } from "react-router-dom";
import AuthLayout from "../components/auth/AuthLayout";
import FadeIn from "../components/ui/FadeIn";
import burgerImage from "../assets/login-burger.jpg";

interface AuthRouteProps {
  registerPath?: string;
}

/**
 * Layout route: se monta una sola vez para /login y /registro.
 * Así la imagen y el panel se deslizan en lugar de reiniciarse.
 */
export default function AuthRoute({ registerPath = "/registro" }: AuthRouteProps) {
  const { pathname } = useLocation();
  const isRegister = useMatch(registerPath) !== null;

  return (
    <AuthLayout
      isRegister={isRegister}
      imageSrc={burgerImage}
      imageAlt="Hamburguesa de pollo crujiente con papas fritas"
    >
      <FadeIn key={pathname}>
        <Outlet />
      </FadeIn>
    </AuthLayout>
  );
}
