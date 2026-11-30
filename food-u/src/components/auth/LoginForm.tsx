import { useState, type FormEvent } from "react";
import Button from "../ui/Button";
import TextField from "../ui/TextField";
import TextLink from "../ui/TextLink";
import AuthPrompt from "./AuthPrompt";

export interface LoginCredentials {
  username: string;
  password: string;
}

interface LoginFormProps {
  onSubmit: (credentials: LoginCredentials) => void | Promise<void>;
  /** Mensaje de error general (credenciales inválidas, fallo de red, etc.). */
  error?: string;
  /** Mensaje informativo (por ejemplo, tras registrarse). */
  notice?: string;
  forgotPasswordPath?: string;
  registerPath?: string;
}

export default function LoginForm({
  onSubmit,
  error,
  notice,
  forgotPasswordPath = "/recuperar-contrasena",
  registerPath = "/registro",
}: LoginFormProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    try {
      await onSubmit({ username: username.trim(), password });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h1 className="text-4xl font-normal text-black">Inicia sesión</h1>

      {notice && (
        <p role="status" className="mt-6 text-sm text-[#636363]">
          {notice}
        </p>
      )}

      <div className={`${notice ? "mt-10" : "mt-16"} space-y-6`}>
        <TextField
          label="Nombre de usuario"
          name="username"
          type="text"
          autoComplete="username"
          required
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <div>
          <TextField
            label="Contraseña"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <TextLink
            to={forgotPasswordPath}
            className="mt-2 inline-block text-base"
          >
            ¿Olvidaste tu contraseña?
          </TextLink>
        </div>
      </div>

      {error && (
        <p role="alert" className="mt-6 text-sm text-red-600">
          {error}
        </p>
      )}

      <Button type="submit" loading={submitting} className="mt-16">
        Iniciar sesión
      </Button>

      <AuthPrompt
        className="mt-5"
        text="¿No tienes una cuenta?"
        linkLabel="Regístrate"
        to={registerPath}
      />
    </form>
  );
}