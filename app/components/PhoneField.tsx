"use client";

import { useState } from "react";

type PhoneFieldProps = {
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

const phonePattern = /^\(21\) \d{5}-\d{4}$/;

export default function PhoneField({
  id = "telefone",
  label = "Telefone",
  placeholder = "(21) XXXXX-XXXX",
  value,
  onChange,
  name = "telefone",
  autoComplete = "tel",
  hint,
  required = false,
}: PhoneFieldProps) {
  const [internalValue, setInternalValue] = useState("");
  const [touched, setTouched] = useState(false);

  const currentValue = value ?? internalValue;

  // Função para formatar o telefone
  const formatPhone = (input: string) => {
    // Remove tudo que não é dígito
    const digits = input.replace(/\D/g, "");

    // Limita a 9 dígitos (DDD + número)
    const limitedDigits = digits.slice(0, 11);

    // Aplica a máscara (21) XXXXX-XXXX
    if (limitedDigits.length <= 2) {
      return limitedDigits;
    } else if (limitedDigits.length <= 7) {
      return `(${limitedDigits.slice(0, 2)}) ${limitedDigits.slice(2)}`;
    } else {
      return `(${limitedDigits.slice(0, 2)}) ${limitedDigits.slice(2, 7)}-${limitedDigits.slice(7)}`;
    }
  };

  const isValid = currentValue.length === 0 || phonePattern.test(currentValue);
  const errorMessage = !isValid && touched ? "Telefone deve seguir o formato (21) XXXXX-XXXX." : "";

  const handleChange: React.ChangeEventHandler<HTMLInputElement> = (event) => {
    const formattedValue = formatPhone(event.target.value);

    if (onChange) {
      // Cria um evento sintético com o valor formatado
      const syntheticEvent = {
        ...event,
        target: {
          ...event.target,
          value: formattedValue,
        },
      };
      onChange(syntheticEvent as React.ChangeEvent<HTMLInputElement>);
    } else {
      setInternalValue(formattedValue);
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
        type="tel"
        value={currentValue}
        onChange={handleChange}
        onBlur={() => setTouched(true)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        required={required}
        maxLength={15} // (21) XXXXX-XXXX = 15 caracteres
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