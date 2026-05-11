"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import EmailField from "../components/EmailField";
import NameField from "../components/NameField";
import PhoneField from "../components/PhoneField";
import { useUser } from "../hooks/useAuth";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function AssociadoPage() {
  const { user, isLoading } = useUser();
  const router = useRouter();

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-slate-100">Carregando...</div>
      </div>
    );
  }

  if (!user) {
    router.push("/login");
    return null;
  }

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

    if (!/^\(\d{2}\) \d{5}-\d{4}$/.test(telefone)) {
      validationErrors.telefone = "Telefone deve seguir o formato (XX) XXXXX-XXXX.";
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
    <div className="flex min-h-screen items-center justify-center px-6 py-16">
      <main className="w-full max-w-2xl rounded-4xl border border-slate-800 bg-slate-950/95 p-8 shadow-[0_35px_120px_-45px_rgba(15,23,42,0.8)] sm:p-10">
        <div className="mb-8 space-y-3 text-center">
          <p className="text-sm uppercase tracking-[0.22em] text-slate-500">Cadastro de associado</p>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-100">Cadastrar novo associado</h1>
          <p className="max-w-xl text-sm leading-6 text-slate-400">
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
          </div>

          <div>
            <PhoneField
              value={telefone}
              onChange={(e) => setTelefone(e.target.value)}
              required
              hint={errors.telefone}
            />
          </div>

          <div>
            <EmailField
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              hint={errors.email || "Opcional"}
            />
          </div>

          {resultado && (
            <div className={`rounded-3xl border p-4 text-sm ${resultado.sucesso ? "border-emerald-700 bg-emerald-950/50 text-emerald-300" : "border-rose-700 bg-rose-950/50 text-rose-300"}`}>
              {resultado.mensagem}
            </div>
          )}

          <button
            type="submit"
            disabled={enviando}
            className="w-full rounded-2xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {enviando ? "Cadastrando..." : "Cadastrar associado"}
          </button>
        </form>
      </main>
    </div>
  );
}
