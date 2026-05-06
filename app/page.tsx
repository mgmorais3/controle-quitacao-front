import Image from "next/image";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default function Home() {
  async function handleLogout() {
    "use server";

    const cookieStore = await cookies();
    cookieStore.delete("authenticated");
    redirect("/");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-6 py-16 font-sans text-zinc-950 dark:bg-black dark:text-zinc-50">
      <main className="w-full max-w-3xl rounded-[2rem] border border-zinc-200 bg-white/90 p-10 shadow-xl shadow-zinc-200/60 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/90 dark:shadow-black/20 sm:p-12">
        <div className="mb-10 flex flex-col items-center gap-6 text-center">
          <Image
            className="dark:invert"
            src="/next.svg"
            alt="Next.js logo"
            width={100}
            height={20}
            priority
          />
          <div className="flex flex-col items-center gap-4 text-center">
            <h1 className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
              Controle de Quitação
            </h1>
            <p className="max-w-xl text-sm leading-6 text-zinc-600 dark:text-zinc-400">
              Sistema de controle financeiro e notificações.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <a
            href="/login"
            className="w-full rounded-2xl bg-cyan-500 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-cyan-400"
          >
            Fazer Login
          </a>
          <a
            href="/private"
            className="w-full rounded-2xl border border-zinc-200 bg-white px-5 py-3 text-center text-sm font-semibold text-zinc-950 transition hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
          >
            Página Private (Protegida)
          </a>
          <a
            href="/template"
            className="w-full rounded-2xl border border-zinc-200 bg-white px-5 py-3 text-center text-sm font-semibold text-zinc-950 transition hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
          >
            Cadastro de template
          </a>
          <form action={handleLogout}>
            <button
              type="submit"
              className="w-full rounded-2xl border border-rose-200 bg-rose-50 px-5 py-3 text-center text-sm font-semibold text-rose-900 transition hover:bg-rose-100 dark:border-rose-800 dark:bg-rose-950 dark:text-rose-100 dark:hover:bg-rose-900"
            >
              Logout
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
