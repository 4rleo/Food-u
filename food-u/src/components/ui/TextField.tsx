import { forwardRef, useId, type InputHTMLAttributes } from "react";

export interface TextFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "placeholder"> {
  label: string;
  error?: string;
}

/**
 * Campo con subrayado y etiqueta flotante.
 * En reposo la etiqueta se ve como placeholder; al enfocar o escribir sube.
 */
const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
  ({ label, error, id, className = "", ...props }, ref) => {
    const autoId = useId();
    const inputId = id ?? autoId;
    const errorId = `${inputId}-error`;

    return (
      <div className={className}>
        <div className="relative">
          <input
            ref={ref}
            id={inputId}
            placeholder=" "
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? errorId : undefined}
            className="peer block w-full border-0 border-b border-[#ADADAD] bg-transparent pb-2 pt-6 text-base text-black outline-none transition-colors focus:border-[#5B87E6]"
            {...props}
          />
          <label
            htmlFor={inputId}
            className="pointer-events-none absolute left-0 top-6 origin-left text-base text-[#606060] transition-all duration-150 peer-focus:top-1 peer-focus:text-xs peer-[&:not(:placeholder-shown)]:top-1 peer-[&:not(:placeholder-shown)]:text-xs"
          >
            {label}
          </label>
        </div>
        {error && (
          <p id={errorId} role="alert" className="mt-1 text-sm text-red-600">
            {error}
          </p>
        )}
      </div>
    );
  }
);

TextField.displayName = "TextField";
export default TextField;
