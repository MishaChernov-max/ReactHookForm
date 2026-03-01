import type { HTMLAttributes } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";

interface Props extends HTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  registration: UseFormRegisterReturn;
}

export function Field({ label, error, registration, ...props }: Props) {
  return (
    <div>
      <label>{label}</label>
      <input
        {...registration}
        {...props}
        className="border border-gray-400  rounded-md"
      />
      {error && <span>{error}</span>}
    </div>
  );
}
