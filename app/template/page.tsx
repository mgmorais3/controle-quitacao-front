"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "../hooks/useAuth";

export default function TemplatePage() {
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

  const [nomeTemplate, setNomeTemplate] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [data, setData] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [resultado, setResultado] = useState<{ sucesso: boolean; mensagem: string } | null>(null);
  const [errors, setErrors] = useState<{ nomeTemplate?: string; mensagem?: string }>({});

  const previewText = () => {
    const sampleName = "João";
    const sampleDate = data || "[data]";
    return mensagem
      .replace(/\{nome\}/gi, sampleName)
      .replace(/\{data\}/gi, sampleDate);
  };

  const validateForm = () => {
    const validationErrors: { nomeTemplate?: string; mensagem?: string } = {};

    if (nomeTemplate.trim().length < 2) {
      validationErrors.nomeTemplate = "Informe um nome de template válido.";
    }

    if (mensagem.trim().length < 10) {
      validationErrors.mensagem = "A mensagem deve ter pelo menos 10 caracteres.";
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
      setResultado({ sucesso: true, mensagem: "Template salvo com sucesso!" });
      setNomeTemplate("");
      setMensagem("");
      setData("");
      setErrors({});
    } catch {
      setResultado({ sucesso: false, mensagem: "Erro ao salvar o template. Tente novamente." });
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-6 py-16">
      <main className="w-full max-w-2xl rounded-4xl border border-slate-800 bg-slate-950/95 p-8 shadow-[0_35px_120px_-45px_rgba(15,23,42,0.8)] sm:p-10">
        <div className="mb-8 space-y-3 text-center">
          <p className="text-sm uppercase tracking-[0.22em] text-slate-500">Cadastro de template</p>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-100">Novo template de mensagem</h1>
          <p className="max-w-xl text-sm leading-6 text-slate-400">
            Defina uma mensagem padrão usando <span className="font-semibold text-slate-100">{`{nome}`}</span> para o nome do associado e opcionalmente <span className="font-semibold text-slate-100">{`{data}`}</span> para a data.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="nomeTemplate" className="mb-3 block text-sm font-semibold text-slate-100">
              Nome do template
            </label>
            <input
              id="nomeTemplate"
              value={nomeTemplate}
              onChange={(e) => setNomeTemplate(e.target.value)}
              placeholder="Ex: Lembrete de vencimento"
              className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-100 outline-none transition duration-150 ease-in-out placeholder:text-slate-500 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
            />
            {errors.nomeTemplate ? <p className="mt-2 text-xs text-rose-300">{errors.nomeTemplate}</p> : null}
          </div>

          <div>
            <label htmlFor="mensagem" className="mb-3 block text-sm font-semibold text-slate-100">
              Mensagem do template
            </label>
            <textarea
              id="mensagem"
              value={mensagem}
              onChange={(e) => setMensagem(e.target.value)}
              placeholder="Digite a mensagem com {nome} e opcionalmente {data}"
              rows={6}
              className="w-full resize-none rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-100 outline-none transition duration-150 ease-in-out placeholder:text-slate-500 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
            />
            {errors.mensagem ? <p className="mt-2 text-xs text-rose-300">{errors.mensagem}</p> : null}
          </div>

          <div>
            <label htmlFor="data" className="mb-3 block text-sm font-semibold text-slate-100">
              Data padrão (opcional)
            </label>
            <input
              id="data"
              type="date"
              value={data}
              onChange={(e) => setData(e.target.value)}
              className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-100 outline-none transition duration-150 ease-in-out focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
            />
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900/85 p-5 text-sm text-slate-300">
            <p className="mb-2 font-semibold text-slate-100">Prévia do template</p>
            <p className="whitespace-pre-line wrap-break-word">{previewText() || "Escreva a mensagem para ver a prévia."}</p>
          </div>

          {resultado && (
            <div className={`rounded-3xl border p-4 text-sm ${resultado.sucesso ? "border-emerald-700 bg-emerald-950/50 text-emerald-300" : "border-rose-700 bg-rose-950/50 text-rose-300"}`}>
              {resultado.mensagem}
            </div>
          )}

          <button
            type="submit"
            disabled={enviando}
            className="w-full rounded-2xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {enviando ? "Salvando template..." : "Salvar template"}
          </button>
        </form>
      </main>
    </div>
  );
}
