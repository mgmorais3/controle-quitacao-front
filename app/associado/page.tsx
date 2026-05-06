"use client";

import { useState } from "react";
import EmailField from "../components/EmailField";
import NameField from "../components/NameField";
import PhoneField from "../components/PhoneField";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function AssociadoPage() {
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [email, setEmail] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [resultado, setResultado] = useState<{ sucesso: boolean; mensagem: string } | null>(null);
  const [errors, setErrors] = useState<{ nome?: string; telefone?: string; email?: string }>({});

  const validateForm = () => {
    const validationErrors: { nome?: string; telefone?: string; email?: string } = {};

    if (nome.trim().length < 2) {
      validationErrors.nome = "Informe um nome válido.";
    }

    if (!/^\(21\) \d{5}-\d{4}$/.test(telefone)) {
      validationErrors.telefone = "Telefone deve seguir o formato (21) XXXXX-XXXX.";
    }

    if (email.length > 0 && !emailPattern.test(email)) {
      validationErrors.email = "Informe um e-mail válido ou deixe em branco.";
    }

    setErrors(validationErrors);
    return Object.keys(validationErrors).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setResultado(null);

    if (!validateForm()) {
      return;
    }

    setEnviando(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1200));

      setResultado({ sucesso: true, mensagem: "Associado cadastrado com sucesso!" });
      setNome("");
      setTelefone("");
      setEmail("");
      setErrors({});
    } catch {
      setResultado({ sucesso: false, mensagem: "Falha ao cadastrar associado. Tente novamente." });
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950 px-6 py-16 text-zinc-100">
      <main className="w-full max-w-2xl rounded-[2rem] border border-zinc-800 bg-zinc-900/95 p-8 shadow-2xl shadow-black/40 sm:p-10">
        <div className="mb-8 space-y-3 text-center">
          <p className="text-sm uppercase tracking-[0.22em] text-zinc-500">Cadastro de associado</p>
          <h1 className="text-3xl font-semibold tracking-tight text-white">Cadastrar novo associado</h1>
          <p className="max-w-xl text-sm leading-6 text-zinc-400">
            Preencha os dados básicos do associado. O e-mail é opcional.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <NameField
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              required
              hint={errors.nome}
            />
            {errors.nome ? <p className="mt-2 text-xs text-rose-300">{errors.nome}</p> : null}
          </div>

          <div>
            <PhoneField
              value={telefone}
              onChange={(e) => setTelefone(e.target.value)}
              required
              hint={errors.telefone}
            />
            {errors.telefone ? <p className="mt-2 text-xs text-rose-300">{errors.telefone}</p> : null}
          </div>

          <div>
            <EmailField
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              hint={errors.email || "Opcional"}
            />
          </div>

          {resultado && (
            <div className={`rounded-2xl p-4 text-sm ${resultado.sucesso ? "border border-emerald-700 bg-emerald-950/50 text-emerald-300" : "border border-rose-700 bg-rose-950/50 text-rose-300"}`}>
              {resultado.mensagem}
            </div>
          )}

          <button
            type="submit"
            disabled={enviando}
            className="w-full rounded-2xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {enviando ? "Cadastrando..." : "Cadastrar associado"}
          </button>
        </form>
      </main>
    </div>
  );
}
