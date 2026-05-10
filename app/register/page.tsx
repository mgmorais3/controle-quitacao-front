"use client";

import { useState } from "react";
import EmailField from "../components/EmailField";
import NameField from "../components/NameField";
import PasswordConfirmField from "../components/PasswordConfirmField";
import PhoneField from "../components/PhoneField";
import { useCreateUsuario } from "../hooks";
import {
  UsuarioRegistration,
  type UsuarioRegistrationErrors,
} from "@/lib/models/UsuarioRegistration";

export default function RegisterPage() {
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [email, setEmail] = useState("");
  const [organizacao, setOrganizacao] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [resultado, setResultado] = useState<{ sucesso: boolean; mensagem: string } | null>(null);
  const [errors, setErrors] = useState<UsuarioRegistrationErrors>({});

  const { createUsuario } = useCreateUsuario();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setResultado(null);

    const registration = new UsuarioRegistration({
      nome,
      telefone,
      email,
      organizacao,
      password,
      confirmPassword,
    });

    if (!registration.validate()) {
      setErrors(registration.errors);
      return;
    }

    setEnviando(true);

    try {
      const response = await createUsuario(registration.toPayload());

      setResultado({ sucesso: true, mensagem: response.message || "Cadastro realizado com sucesso!" });
      setNome("");
      setTelefone("");
      setEmail("");
      setOrganizacao("");
      setPassword("");
      setConfirmPassword("");
      setErrors({});
    } catch (error) {
      setResultado({
        sucesso: false,
        mensagem:
          error instanceof Error
            ? error.message
            : "Falha ao cadastrar. Tente novamente.",
      });
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-6 py-16">
      <main className="w-full max-w-2xl rounded-4xl border border-slate-800 bg-slate-950/95 p-8 shadow-[0_35px_120px_-45px_rgba(15,23,42,0.8)] sm:p-10">
        <div className="mb-8 space-y-3 text-center">
          <p className="text-sm uppercase tracking-[0.22em] text-slate-500">Cadastro na plataforma</p>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-100">Crie sua conta</h1>
          <p className="max-w-xl text-sm leading-6 text-slate-400">
            Preencha os dados obrigatórios para acessar o sistema: nome, telefone, e-mail e organização.
          </p>
          <p className="text-xs text-slate-500">Campos com * são obrigatórios.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <NameField
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
            hint={errors.nome}
            label="Nome *"
          />

          <PhoneField
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
            required
            hint={errors.telefone}
            label="Telefone *"
          />

          <EmailField
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            hint={errors.email || "Opcional"}
            label="E-mail"
          />

          <PasswordConfirmField
            value={password}
            confirmValue={confirmPassword}
            onChange={(e) => setPassword(e.target.value)}
            onConfirmChange={(e) => setConfirmPassword(e.target.value)}
            hint={errors.confirmPassword || errors.password}
            label="Senha"
          />

          <div className="space-y-3">
            <label htmlFor="organizacao" className="block text-sm font-semibold text-slate-100">
              Organização
            </label>
            <input
              id="organizacao"
              name="organizacao"
              type="text"
              value={organizacao}
              onChange={(e) => setOrganizacao(e.target.value)}
              placeholder="Nome da sua organização"
              autoComplete="organization"
              className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-100 outline-none transition duration-150 ease-in-out placeholder:text-slate-500 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
            />
          </div>

          {resultado && (
            <div
              className={`rounded-3xl border p-4 text-sm ${
                resultado.sucesso
                  ? "border-emerald-700 bg-emerald-950/50 text-emerald-300"
                  : "border-rose-700 bg-rose-950/50 text-rose-300"
              }`}
            >
              {resultado.mensagem}
            </div>
          )}

          <button
            type="submit"
            disabled={enviando}
            className="w-full rounded-2xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {enviando ? "Cadastrando..." : "Cadastrar-se"}
          </button>
        </form>
      </main>
    </div>
  );
}
