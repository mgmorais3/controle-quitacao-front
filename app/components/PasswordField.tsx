"use client";

import { useState } from "react";

type PasswordFieldProps = {
  id?: string;
  label?: string;
  placeholder?: string;
  value?: string;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  name?: string;
  autoComplete?: string;
  hint?: string;
};

export default function PasswordField({
  id = "password",
  label = "Senha",
  placeholder = "Digite sua senha",
  value,
  onChange,
  name = "password",
  autoComplete = "current-password",
  hint,
}: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);
  const [internalValue, setInternalValue] = useState("");

  const currentValue = value ?? internalValue;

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
      <div className="relative">
        <input
          id={id}
          name={name}
          type={visible ? "text" : "password"}
          value={currentValue}
          onChange={handleChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className="peer w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-950 outline-none transition duration-150 ease-in-out placeholder:text-zinc-400 focus:border-zinc-500 focus:ring-2 focus:ring-zinc-200 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-500 dark:focus:ring-zinc-700"
        />
        <button
          type="button"
          onClick={() => setVisible((current) => !current)}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-transparent bg-zinc-100/90 px-3 py-1 text-xs font-medium text-zinc-800 transition hover:bg-zinc-200 dark:bg-zinc-900/90 dark:text-zinc-100 dark:hover:bg-zinc-800"
        >
          {visible ? "Ocultar" : "Mostrar"}
        </button>
      </div>
      {hint ? (
        <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">{hint}</p>
      ) : null}
    </div>
  );
}
