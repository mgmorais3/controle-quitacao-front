"use client";

import { useState } from "react";
import PhoneField from "../components/PhoneField";
import WhatsAppButton from "../components/WhatsAppButton";
import AssociateSelect from "../components/AssociateSelect";
import TextTemplateSelectEdit from "../components/TextTemplateSelectEdit";

interface Associate {
  id: string;
  name: string;
  phone: string;
  email?: string;
}

export default function NotificarPage() {
  const [titulo, setTitulo] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [tipo, setTipo] = useState("info");
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [resultado, setResultado] = useState<{ sucesso: boolean; mensagem: string } | null>(null);
  const [whatsappLink, setWhatsappLink] = useState<string | null>(null);
  const [selectedAssociate, setSelectedAssociate] = useState<Associate | null>(null);
  const whatsappNumber = "5521969143673";
  const whatsappMessage = `Olá, meu nome é ${nome || "[nome]"}. Telefone: ${telefone || "[telefone]"}. Título: ${titulo || "[título]"}. Mensagem: ${mensagem || "[mensagem]"}`;

  const buildWhatsAppUrl = () => {
    const rawText = `Olá, meu nome é ${nome || "[nome]"}.\n\nTelefone: ${telefone || "[telefone]"}\n\nTítulo: ${titulo || "[título]"}\n\nMensagem: ${mensagem || "[mensagem]"}`;
    const encodedText = encodeURIComponent(rawText);
    return `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodedText}`;
  };

  const openWhatsApp = () => {
    const rawText = `Olá, meu nome é ${nome || "[nome]"}.\n\nTelefone: ${telefone || "[telefone]"}\n\nTítulo: ${titulo || "[título]"}\n\nMensagem: ${mensagem || "[mensagem]"}`;
    const encodedText = encodeURIComponent(rawText);

    // Tenta o protocolo nativo do WhatsApp primeiro (funciona melhor no mobile)
    const whatsappMobileUrl = `whatsapp://send?phone=${whatsappNumber}&text=${encodedText}`;
    const whatsappWebUrl = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodedText}`;
    
    // Detecta se é mobile
    const isMobile = /iPhone|iPad|iPod|Android|webOS|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    if (isMobile) {
      // Tenta abrir o app nativo
      window.location.href = whatsappMobileUrl;
      
      // Se não abrir em 1 segundo, tenta a URL web como fallback
      setTimeout(() => {
        window.location.href = whatsappWebUrl;
      }, 1000);
    } else {
      // Desktop: abre em nova aba
      window.open(whatsappWebUrl, "_blank");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEnviando(true);
    setResultado(null);

    // Abre o WhatsApp com a mensagem pré-preenchida
    openWhatsApp();

    try {
      // Simulação de envio para backend
      await new Promise(resolve => setTimeout(resolve, 2000));

      setResultado({
        sucesso: true,
        mensagem: "Notificação enviada com sucesso!"
      });

      // Limpar formulário
      setTitulo("");
      setMensagem("");
      setTipo("info");
      setNome("");
      setTelefone("");
    } catch {
      setResultado({
        sucesso: false,
        mensagem: "Erro ao enviar notificação. Tente novamente."
      });
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950 px-6 py-16 text-zinc-100">
      <main className="w-full max-w-2xl rounded-[2rem] border border-zinc-800 bg-zinc-900/95 p-8 shadow-2xl shadow-black/40 sm:p-10">
        <div className="mb-8 space-y-3 text-center">
          <p className="text-sm uppercase tracking-[0.22em] text-zinc-500">Sistema de notificações</p>
          <h1 className="text-3xl font-semibold tracking-tight text-white">Enviar notificação</h1>
          <p className="max-w-xl text-sm leading-6 text-zinc-400">
            Envie notificações importantes para todos os usuários do sistema.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            {/* <label htmlFor="titulo" className="mb-3 block text-sm font-semibold text-zinc-100">
              Título da notificação
            </label>
            <input
              id="titulo"
              type="text"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              placeholder="Digite o título da notificação"
              required
              className="w-full rounded-2xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-sm text-zinc-100 outline-none transition duration-150 ease-in-out placeholder:text-zinc-500 focus:border-zinc-500 focus:ring-2 focus:ring-zinc-700"
            /> */}
          </div>

          <AssociateSelect
            onSelect={(associate) => {
              setSelectedAssociate(associate);
              setNome(associate?.name || "");
              setTelefone(associate?.phone || "");
            }}
          />
{/* 
          <PhoneField
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
            // required
          /> */}

          {/* <div>
            <label htmlFor="tipo" className="mb-3 block text-sm font-semibold text-zinc-100">
              Tipo da notificação
            </label>
            <select
              id="tipo"
              value={tipo}
              onChange={(e) => setTipo(e.target.value)}
              className="w-full rounded-2xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-sm text-zinc-100 outline-none transition duration-150 ease-in-out focus:border-zinc-500 focus:ring-2 focus:ring-zinc-700"
            >
              <option value="info">Informação</option>
              <option value="success">Sucesso</option>
              <option value="warning">Aviso</option>
              <option value="error">Erro</option>
            </select>
          </div> */}

          {/* <div>
            <label htmlFor="mensagem" className="mb-3 block text-sm font-semibold text-zinc-100">
              Mensagem
            </label>
            <textarea
              id="mensagem"
              value={mensagem}
              onChange={(e) => setMensagem(e.target.value)}
              placeholder="Digite a mensagem da notificação"
              required
              rows={4}
              className="w-full resize-none rounded-2xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-sm text-zinc-100 outline-none transition duration-150 ease-in-out placeholder:text-zinc-500 focus:border-zinc-500 focus:ring-2 focus:ring-zinc-700"
            />
          </div> */}

          <TextTemplateSelectEdit templates={[]} selectedTemplateId={""} />

          {resultado && (
            <div className={`rounded-2xl p-4 text-sm ${
              resultado.sucesso
                ? "border border-emerald-700 bg-emerald-950/50 text-emerald-300"
                : "border border-rose-700 bg-rose-950/50 text-rose-300"
            }`}>
              {resultado.mensagem}
            </div>
          )}

          <WhatsAppButton
            message={whatsappMessage}
            buttonText="Enviar no WhatsApp"
          />

          {/* <button
            type="submit"
            disabled={enviando}
            className="w-full rounded-2xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {enviando ? "Enviando..." : "Enviar notificação"}
          </button> */}

        </form>
        <WhatsAppButton
            message={"oi"}
            buttonText="Enviar no WhatsApp"
          />
      </main>
    </div>
  );
}
