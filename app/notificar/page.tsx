"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import WhatsAppButton from "../components/WhatsAppButton";
import AssociateSelect from "../components/AssociateSelect";
import TextTemplateSelectEdit from "../components/TextTemplateSelectEdit";
import { useUser } from "../hooks/useAuth";

interface Associate {
  id: string;
  name: string;
  phone: string;
  email?: string;
}

export default function NotificarPage() {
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

  const [titulo, setTitulo] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [resultado, setResultado] = useState<{ sucesso: boolean; mensagem: string } | null>(null);
  const [selectedAssociate, setSelectedAssociate] = useState<Associate | null>(null);
  const whatsappNumber = "5521969143673";
  const whatsappMessage = `Olá, meu nome é ${nome || "[nome]"}. Telefone: ${telefone || "[telefone]"}. Título: ${titulo || "[título]"}. Mensagem: ${mensagem || "[mensagem]"}`;

  const openWhatsApp = () => {
    const rawText = `Olá, meu nome é ${nome || "[nome]"}.\n\nTelefone: ${telefone || "[telefone]"}\n\nTítulo: ${titulo || "[título]"}\n\nMensagem: ${mensagem || "[mensagem]"}`;
    const encodedText = encodeURIComponent(rawText);
    const whatsappWebUrl = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodedText}`;

    window.open(whatsappWebUrl, "_blank");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEnviando(true);
    setResultado(null);

    openWhatsApp();

    try {
      await new Promise((resolve) => setTimeout(resolve, 1200));

      setResultado({ sucesso: true, mensagem: "Notificação enviada com sucesso!" });
      setTitulo("");
      setMensagem("");
      setNome("");
      setTelefone("");
      setSelectedAssociate(null);
    } catch {
      setResultado({ sucesso: false, mensagem: "Erro ao enviar notificação. Tente novamente." });
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-6 py-16">
      <main className="w-full max-w-2xl rounded-4xl border border-slate-800 bg-slate-950/95 p-8 shadow-[0_35px_120px_-45px_rgba(15,23,42,0.8)] sm:p-10">
        <div className="mb-8 space-y-3 text-center">
          <p className="text-sm uppercase tracking-[0.22em] text-slate-500">Sistema de notificações</p>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-100">Enviar notificação</h1>
          <p className="max-w-xl text-sm leading-6 text-slate-400">
            Envie notificações importantes para associados e configure mensagens personalizadas.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <AssociateSelect
            onSelect={(associate) => {
              setSelectedAssociate(associate);
              setNome(associate?.name || "");
              setTelefone(associate?.phone || "");
            }}
          />

          {selectedAssociate ? (
            <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-4 text-sm text-slate-300">
              <p className="text-sm font-semibold text-slate-100">Associado selecionado</p>
              <p className="mt-2">Nome: {selectedAssociate.name}</p>
              <p>Telefone: {selectedAssociate.phone}</p>
              {selectedAssociate.email ? <p>E-mail: {selectedAssociate.email}</p> : null}
            </div>
          ) : (
            <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-4 text-sm text-slate-500">
              Selecione um associado para preencher automaticamente o nome e o telefone.
            </div>
          )}

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="titulo" className="mb-3 block text-sm font-semibold text-slate-100">
                Título da notificação
              </label>
              <input
                id="titulo"
                type="text"
                value={titulo}
                onChange={(e) => setTitulo(e.target.value)}
                placeholder="Digite o título da notificação"
                className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-100 outline-none transition duration-150 ease-in-out placeholder:text-slate-500 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
              />
            </div>

            <div>
              <label htmlFor="nome" className="mb-3 block text-sm font-semibold text-slate-100">
                Nome do associado
              </label>
              <input
                id="nome"
                type="text"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Nome do associado"
                className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-100 outline-none transition duration-150 ease-in-out placeholder:text-slate-500 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
              />
            </div>
          </div>

          <div>
            <label htmlFor="mensagem" className="mb-3 block text-sm font-semibold text-slate-100">
              Mensagem
            </label>
            <textarea
              id="mensagem"
              value={mensagem}
              onChange={(e) => setMensagem(e.target.value)}
              placeholder="Digite a mensagem da notificação"
              rows={4}
              className="w-full resize-none rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-100 outline-none transition duration-150 ease-in-out placeholder:text-slate-500 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
            />
          </div>

          <TextTemplateSelectEdit templates={[]} selectedTemplateId={""} />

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
            {enviando ? "Enviando..." : "Enviar no WhatsApp"}
          </button>
        </form>
      </main>
    </div>
  );
}
