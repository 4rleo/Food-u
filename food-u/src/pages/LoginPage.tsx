import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import LoginForm, { type LoginCredentials } from "../components/auth/LoginForm";

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState<string>();

  const registered = Boolean(
    (location.state as { registered?: boolean } | null)?.registered
  );

  async function handleLogin(credentials: LoginCredentials) {
    setError(undefined);
    try {
      // TODO: conecta aquí tu servicio de autenticación.
      // await authService.login(credentials);
      console.log("login", credentials.username);
      navigate("/");
    } catch {
      setError("Usuario o contraseña incorrectos.");
    }
  }

  return (
    <LoginForm
      onSubmit={handleLogin}
      error={error}
      
    />
  );
}