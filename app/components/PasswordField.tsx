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
    <div className="space-y-3">
      <label htmlFor={id} className="block text-sm font-semibold text-slate-100">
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
          className="peer w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-100 outline-none transition duration-150 ease-in-out placeholder:text-slate-500 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
        />
        <button
          type="button"
          onClick={() => setVisible((current) => !current)}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-slate-700 bg-slate-900/95 px-3 py-1 text-xs font-medium text-slate-100 transition hover:bg-slate-800"
        >
          {visible ? "Ocultar" : "Mostrar"}
        </button>
      </div>
      {hint ? (
        <p className="text-xs text-slate-400">{hint}</p>
      ) : null}
    </div>
  );
}
