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
    <div className="space-y-3">
      <label htmlFor={id} className="block text-sm font-semibold text-slate-100">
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
        className={`w-full rounded-2xl border px-4 py-3 text-sm outline-none transition duration-150 ease-in-out placeholder:text-slate-500 focus:ring-2 ${
          isValid
            ? "border-slate-700 bg-slate-900 text-slate-100 focus:border-cyan-500 focus:ring-cyan-500/20"
            : "border-rose-500 bg-rose-950/20 text-rose-200 focus:border-rose-500 focus:ring-rose-500/20"
        }`}
      />
      {hint || errorMessage ? (
        <p className={`text-xs ${isValid ? "text-slate-400" : "text-rose-300"}`}>
          {errorMessage || hint}
        </p>
      ) : null}
    </div>
  );
}
