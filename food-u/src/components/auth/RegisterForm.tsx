import { useState, type ChangeEvent, type FormEvent } from "react";
import Button from "../ui/Button";
import TextField from "../ui/TextField";
import AuthPrompt from "./AuthPrompt";

export interface RegisterData {
  fullName: string;
  boleta: string;
  email: string;
  password: string;
}

interface Values extends RegisterData {
  confirmPassword: string;
}

type Errors = Partial<Record<keyof Values, string>>;

const BOLETA_PATTERN = /^\d+$/; // ajusta aquí si defines una longitud fija
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD = 8;

function validate(v: Values): Errors {
  const errors: Errors = {};
  if (!v.fullName.trim()) errors.fullName = "Escribe tu nombre completo.";
  if (!v.boleta.trim()) errors.boleta = "Escribe tu número de boleta.";
  else if (!BOLETA_PATTERN.test(v.boleta.trim()))
    errors.boleta = "La boleta solo lleva números.";
  if (!v.email.trim()) errors.email = "Escribe tu correo electrónico.";
  else if (!EMAIL_PATTERN.test(v.email.trim()))
    errors.email = "Ingresa un correo válido.";
  if (v.password.length < MIN_PASSWORD)
    errors.password = `Usa al menos ${MIN_PASSWORD} caracteres.`;
  if (v.confirmPassword !== v.password)
    errors.confirmPassword = "Las contraseñas no coinciden.";
  return errors;
}

interface RegisterFormProps {
  onSubmit: (data: RegisterData) => void | Promise<void>;
  /** Mensaje de error general (boleta ya registrada, fallo de red, etc.). */
  error?: string;
  loginPath?: string;
}

export default function RegisterForm({
  onSubmit,
  error,
  loginPath = "/login",
}: RegisterFormProps) {
  const [values, setValues] = useState<Values>({
    fullName: "",
    boleta: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);

  const bind = (field: keyof Values) => ({
    name: field,
    value: values[field],
    error: errors[field],
    onChange: (e: ChangeEvent<HTMLInputElement>) => {
      setValues((v) => ({ ...v, [field]: e.target.value }));
      setErrors((er) => ({ ...er, [field]: undefined }));
    },
  });

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSubmitting(true);
    try {
      await onSubmit({
        fullName: values.fullName.trim(),
        boleta: values.boleta.trim(),
        email: values.email.trim(),
        password: values.password,
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h1 className="text-4xl font-normal text-black">Regístrate</h1>

      <div className="mt-10 space-y-3">
        <TextField
          label="Nombre completo"
          type="text"
          autoComplete="name"
          {...bind("fullName")}
        />
        <TextField
          label="Número de boleta"
          type="text"
          inputMode="numeric"
          autoComplete="off"
          {...bind("boleta")}
        />
        <TextField
          label="Correo electrónico"
          type="email"
          autoComplete="email"
          {...bind("email")}
        />
        <TextField
          label="Contraseña"
          type="password"
          autoComplete="new-password"
          {...bind("password")}
        />
        <TextField
          label="Confirmar contraseña"
          type="password"
          autoComplete="new-password"
          {...bind("confirmPassword")}
        />
      </div>

      {error && (
        <p role="alert" className="mt-6 text-sm text-red-600">
          {error}
        </p>
      )}

      <Button type="submit" loading={submitting} className="mt-10">
        Crear cuenta
      </Button>

      <AuthPrompt
        className="mt-5"
        text="¿Ya tienes una cuenta?"
        linkLabel="Inicia sesión"
        to={loginPath}
      />
    </form>
  );
}
