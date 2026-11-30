import { useState } from "react";
import { useNavigate } from "react-router-dom";
import RegisterForm, { type RegisterData } from "../components/auth/RegisterForm";

export default function RegisterPage() {
  const navigate = useNavigate();
  const [error, setError] = useState<string>();

  async function handleRegister(data: RegisterData) {
    setError(undefined);
    try {
      // TODO: conecta aquí tu servicio de registro.
      // await authService.register(data);
      console.log("register", data.boleta);
      // El login muestra el aviso de que un administrador validará la cuenta.
      navigate("/login", { state: { registered: true } });
    } catch {
      setError("No pudimos crear tu cuenta. Inténtalo de nuevo.");
    }
  }

  return <RegisterForm onSubmit={handleRegister} error={error} />;
}
