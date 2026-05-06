"use client";

import { useState } from "react";

type NameFieldProps = {
  id?: string;
  label?: string;
  placeholder?: string;
  value?: string;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  name?: string;
  autoComplete?: string;
  hint?: string;
  required?: boolean;
};

export default function NameField({
  id = "nome",
  label = "Nome",
  placeholder = "Digite seu nome completo",
  value,
  onChange,
  name = "nome",
  autoComplete = "name",
  hint,
  required = false,
}: NameFieldProps) {
  const [internalValue, setInternalValue] = useState("");
  const [touched, setTouched] = useState(false);

  const currentValue = value ?? internalValue;
  const isValid = currentValue.length === 0 || currentValue.trim().length >= 2;
  const errorMessage = !isValid && touched ? "Nome deve ter pelo menos 2 caracteres." : "";

  const handleChange: React.ChangeEventHandler<HTMLInputElement> = (event) => {
    if (onChange) {
      onChange(event);
    } else {
      setInternalValue(event.target.value);
    }
  };

  return (
    <div>
      <label htmlFor={id} className="mb-3 block text-sm font-semibold text-zinc-100">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type="text"
        value={currentValue}
        onChange={handleChange}
        onBlur={() => setTouched(true)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        required={required}
        className={`w-full rounded-2xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-sm text-zinc-100 outline-none transition duration-150 ease-in-out placeholder:text-zinc-500 focus:ring-2 ${
          isValid
            ? "focus:border-zinc-500 focus:ring-zinc-700"
            : "border-rose-500 bg-rose-950/20 text-rose-200 focus:border-rose-500 focus:ring-rose-700"
        }`}
      />
      {hint || errorMessage ? (
        <p className={`mt-3 text-xs ${isValid ? "text-zinc-500" : "text-rose-300"}`}>
          {errorMessage || hint}
        </p>
      ) : null}
    </div>
  );
}