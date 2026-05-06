"use client";

import { useMemo, useState } from "react";

type PasswordConfirmFieldProps = {
  id?: string;
  label?: string;
  placeholder?: string;
  value?: string;
  confirmValue?: string;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  onConfirmChange?: React.ChangeEventHandler<HTMLInputElement>;
  name?: string;
  confirmName?: string;
  autoComplete?: string;
  hint?: string;
};

const strengthLevels = [
  { label: "Muito fraca", color: "bg-rose-500", width: "w-1/4" },
  { label: "Fraca", color: "bg-amber-500", width: "w-2/4" },
  { label: "Boa", color: "bg-sky-500", width: "w-3/4" },
  { label: "Forte", color: "bg-emerald-500", width: "w-full" },
];

function calculateStrength(password: string) {
  if (!password) return { score: 0, label: "Nenhuma senha" };

  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  const normalizedScore = Math.min(Math.max(score, 0), 4);
  return {
    score: normalizedScore,
    label: strengthLevels[normalizedScore - 1]?.label ?? "Muito fraca",
  };
}

export default function PasswordConfirmField({
  id = "password",
  label = "Senha",
  placeholder = "Digite sua senha",
  value,
  confirmValue,
  onChange,
  onConfirmChange,
  name = "password",
  confirmName = "confirmPassword",
  autoComplete = "new-password",
  hint,
}: PasswordConfirmFieldProps) {
  const [visible, setVisible] = useState(false);
  const [internalValue, setInternalValue] = useState("");
  const [internalConfirm, setInternalConfirm] = useState("");

  const currentValue = value ?? internalValue;
  const currentConfirm = confirmValue ?? internalConfirm;
  const strength = useMemo(() => calculateStrength(currentValue), [currentValue]);
  const passwordsMatch = currentConfirm.length === 0 || currentValue === currentConfirm;
  const hasMatchError = currentConfirm.length > 0 && !passwordsMatch;
  const isWeak = currentValue.length > 0 && strength.score < 3;
  const errorMessage = hasMatchError
    ? "As senhas não coincidem."
    : isWeak
    ? "Senha muito fraca. Use 8+ caracteres, letras, números e símbolos."
    : "";

  const handleChange: React.ChangeEventHandler<HTMLInputElement> = (event) => {
    if (onChange) {
      onChange(event);
    } else {
      setInternalValue(event.target.value);
    }
  };

  const handleConfirmChange: React.ChangeEventHandler<HTMLInputElement> = (event) => {
    if (onConfirmChange) {
      onConfirmChange(event);
    } else {
      setInternalConfirm(event.target.value);
    }
  };

  return (
    <div className="w-full max-w-md rounded-3xl border border-zinc-200 bg-white/90 p-5 shadow-sm shadow-zinc-200/60 dark:border-zinc-800 dark:bg-zinc-950/80 dark:shadow-black/10 sm:p-6">
      <div className="space-y-5">
        <div>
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
        </div>

        <div>
          <label htmlFor={`${id}-confirm`} className="mb-3 block text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            Confirmar senha
          </label>
          <input
            id={`${id}-confirm`}
            name={confirmName}
            type={visible ? "text" : "password"}
            value={currentConfirm}
            onChange={handleConfirmChange}
            placeholder="Repita sua senha"
            autoComplete="new-password"
            className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-950 outline-none transition duration-150 ease-in-out placeholder:text-zinc-400 focus:border-zinc-500 focus:ring-2 focus:ring-zinc-200 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-500 dark:focus:ring-zinc-700"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-medium text-zinc-600 dark:text-zinc-300">
            <span>Força da senha</span>
            <span>{strength.label}</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
            <div
              className={`h-full rounded-full ${strengthLevels[strength.score - 1]?.color ?? "bg-rose-500"} ${strengthLevels[strength.score - 1]?.width ?? "w-0"} transition-all duration-300`}
            />
          </div>
        </div>

        {(hint || errorMessage) ? (
          <p className={`text-xs ${errorMessage ? "text-rose-600 dark:text-rose-300" : "text-zinc-500 dark:text-zinc-400"}`}>
            {errorMessage || hint}
          </p>
        ) : null}
      </div>
    </div>
  );
}
