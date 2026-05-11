export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center px-6 py-16">
      <main className="w-full max-w-3xl rounded-4xl border border-slate-800 bg-slate-950/95 p-10 shadow-[0_35px_120px_-45px_rgba(15,23,42,0.8)] backdrop-blur-sm sm:p-12">
        <div className="mb-10 text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-cyan-500 text-2xl font-bold text-slate-950 shadow-lg shadow-cyan-500/20">
            CQ
          </div>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-100 sm:text-5xl">
            Bem-vindo ao Controle de Quitação
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
            Use o sidebar para navegar entre Associados e Templates.
          </p>
        </div>

        <div className="grid gap-6 rounded-4xl border border-slate-800 bg-slate-900/80 p-6 text-slate-200 sm:grid-cols-2">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-400">Gestão</p>
            <h2 className="mt-3 text-xl font-semibold text-slate-100">Gerencie associados</h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Organize dados, contatos e histórico de quitações com controles rápidos e seguros.
            </p>
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-400">Comunicação</p>
            <h2 className="mt-3 text-xl font-semibold text-slate-100">Crie templates</h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Configure mensagens padrão para notificações e acelere o envio de alertas por WhatsApp.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
