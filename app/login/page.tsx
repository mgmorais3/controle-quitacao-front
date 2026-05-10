"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import EmailField from "../components/EmailField";
import PasswordField from "../components/PasswordField";
import PhoneField from "../components/PhoneField";
import { useLogin } from "../hooks";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const router = useRouter();
  const { login, error, isLoggingIn } = useLogin();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);

    if (!email.trim() && !telefone.trim()) {
      setErrorMessage("Informe e-mail ou telefone e sua senha.");
      return;
    }

    try {
      await login({ email: email.trim() || undefined, telefone: telefone.trim() || undefined, password });
      router.push("/");
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Falha ao autenticar.");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-6 py-16">
      <main className="w-full max-w-2xl rounded-4xl border border-slate-800 bg-slate-950/95 p-8 shadow-[0_35px_120px_-45px_rgba(15,23,42,0.8)] sm:p-10">
        <div className="mb-8 space-y-3 text-center">
          <p className="text-sm uppercase tracking-[0.22em] text-slate-500">Acesso seguro</p>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-100">Entrar na sua conta</h1>
          <p className="max-w-xl text-sm leading-6 text-slate-400">
            Faça login usando as credenciais da plataforma para receber um token JWT seguro.
          </p>
        </div>

        {(errorMessage || error) && (
          <div className="mb-6 rounded-3xl border border-rose-700/80 bg-rose-950/60 p-4 text-sm text-rose-300">
            {errorMessage || (error as Error)?.message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <EmailField
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            hint="Use o e-mail ou o telefone cadastrado."
            label="E-mail"
          />

          <PhoneField
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
            hint="Use o telefone cadastrado ou o e-mail acima."
            label="Telefone"
          />

          <PasswordField value={password} onChange={(e) => setPassword(e.target.value)} hint="Digite sua senha." />

          <button
            type="submit"
            disabled={isLoggingIn}
            className="w-full rounded-2xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoggingIn ? "Entrando..." : "Entrar"}
          </button>
        </form>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <a
            href="/register"
            // className="inline-flex items-center justify-center rounded-2xl border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-400 hover:text-cyan-300"
          >
            Não tem conta? Cadastrar-se
          </a>
        </div>
      </main>
    </div>
  );
}
