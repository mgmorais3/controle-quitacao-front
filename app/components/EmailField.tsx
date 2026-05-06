"use client";

import { useState } from "react";

type EmailFieldProps = {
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

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function EmailField({
  id = "email",
  label = "E-mail",
  placeholder = "seu@email.com",
  value,
  onChange,
  name = "email",
  autoComplete = "email",
  hint,
  required = false,
}: EmailFieldProps) {
  const [internalValue, setInternalValue] = useState("");
  const [touched, setTouched] = useState(false);

  const currentValue = value ?? internalValue;
  const isValid = currentValue.length === 0 || emailPattern.test(currentValue);
  const errorMessage = !isValid && touched ? "Insira um e-mail válido." : "";

  const handleChange: React.ChangeEventHandler<HTMLInputElement> = (event) => {
    if (onChange) {
      onChange(event);
    } else {
      setInternalValue(event.target.value);
    }
  };

  return (
    <div className="w-full max-w-md rounded-3xl border border-zinc-200 bg-white/90 p-5 shadow-sm shadow-zinc-200/60 dark:border-zinc-800 dark:bg-zinc-950/80 dark:shadow-black/10 sm:p-6">
      <label htmlFor={id} className="mb-3 block text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type="email"
        value={currentValue}
        onChange={handleChange}
        onBlur={() => setTouched(true)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        required={required}
        className={`w-full rounded-2xl border px-4 py-3 text-sm outline-none transition duration-150 ease-in-out placeholder:text-zinc-400 focus:ring-2 dark:placeholder:text-zinc-500 ${
          isValid
            ? "border-zinc-200 bg-zinc-50 text-zinc-950 focus:border-zinc-500 focus:ring-zinc-200 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-zinc-500 dark:focus:ring-zinc-700"
            : "border-rose-500 bg-rose-50 text-rose-900 focus:border-rose-500 focus:ring-rose-200 dark:bg-rose-950/20 dark:text-rose-200"
        }`}
      />
      {hint || errorMessage ? (
        <p className={`mt-3 text-xs ${isValid ? "text-zinc-500 dark:text-zinc-400" : "text-rose-600 dark:text-rose-300"}`}>
          {errorMessage || hint}
        </p>
      ) : null}
    </div>
  );
}
