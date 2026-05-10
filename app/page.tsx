export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center px-6 py-16">
      <main className="w-full max-w-3xl rounded-4xl border border-slate-800 bg-slate-950/95 p-10 shadow-[0_35px_120px_-45px_rgba(15,23,42,0.8)] backdrop-blur-sm sm:p-12">
        <div className="mb-10 text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-cyan-500 text-2xl font-bold text-slate-950 shadow-lg shadow-cyan-500/20">
            CQ
          </div>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-100 sm:text-5xl">
            Sistema de controle de quitação para associados
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
            Gerencie associados, quitações e débitos em um único painel. Crie mensagens padrões para notificação e automatize sua comunicação com segurança.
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
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-400">Financeiro</p>
            <h2 className="mt-3 text-xl font-semibold text-slate-100">Controle débitos</h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Acompanhe débitos e quitações de forma transparente para cada associado.
            </p>
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-400">Acesso</p>
            <h2 className="mt-3 text-xl font-semibold text-slate-100">Comece agora</h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Faça login para acessar o painel ou registre um novo associado para iniciar o uso.
            </p>
          </div>
        </div>

        {/* <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <a
            href="/login"
            className="inline-flex items-center justify-center rounded-2xl bg-cyan-500 px-6 py-4 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
          >
            Fazer login
          </a>
          <a
            href="/associado"
            className="inline-flex items-center justify-center rounded-2xl border border-slate-700 bg-slate-900 px-6 py-4 text-sm font-semibold text-slate-100 transition hover:border-slate-500 hover:bg-slate-800"
          >
            Cadastrar associado
          </a>
        </div> */}
      </main>
    </div>
  );
}
