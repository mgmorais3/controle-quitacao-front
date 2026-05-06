import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import EmailField from "../components/EmailField";
import PasswordField from "../components/PasswordField";

export const metadata: Metadata = {
  title: "Login",
  description: "Página de login com validação de e-mail e senha",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string; error?: string }>;
}) {
  const params = await searchParams;
  const callbackUrl = params.callbackUrl || "/";
  const hasError = params.error === "invalid";

  async function handleLogin(formData: FormData) {
    "use server";

    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    // Simulação de validação (substitua por sua lógica real)
    if (email === "admin@example.com" && password === "123456") {
      // Definir cookie de autenticação
      const cookieStore = await cookies();
      cookieStore.set("authenticated", "true", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 60 * 60 * 24 * 7, // 7 dias
      });

      redirect(callbackUrl);
    }

    // Se falhar, redirecionar de volta para login com erro
    redirect(`/login?error=invalid&callbackUrl=${encodeURIComponent(callbackUrl)}`);
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950 px-6 py-16 text-zinc-100">
      <main className="w-full max-w-2xl rounded-[2rem] border border-zinc-800 bg-zinc-900/95 p-8 shadow-2xl shadow-black/40 sm:p-10">
        <div className="mb-8 space-y-3 text-center">
          <p className="text-sm uppercase tracking-[0.22em] text-zinc-500">Acesso seguro</p>
          <h1 className="text-3xl font-semibold tracking-tight text-white">Entrar na sua conta</h1>
          <p className="max-w-xl text-sm leading-6 text-zinc-400">
            Faça login para acessar o painel, visualizar seus dados e continuar usando o serviço.
          </p>
        </div>

        {hasError && (
          <div className="mb-6 rounded-2xl border border-rose-700 bg-rose-950/50 p-4 text-sm text-rose-300">
            E-mail ou senha incorretos. Tente novamente.
          </div>
        )}

        <form action={handleLogin} className="space-y-6">
          <EmailField hint="Digite o e-mail usado no cadastro." />
          <PasswordField hint="Digite sua senha." />

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <label className="inline-flex items-center gap-2 text-sm text-zinc-400">
              <input type="checkbox" name="remember" className="h-4 w-4 rounded border-zinc-700 bg-zinc-900 text-cyan-500 focus:ring-cyan-500" />
              Manter conectado
            </label>
            <a href="#" className="text-sm text-cyan-400 transition hover:text-cyan-300">
              Esqueceu a senha?
            </a>
          </div>

          <button
            type="submit"
            className="w-full rounded-2xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
          >
            Entrar
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-zinc-500">
          Não tem uma conta?{' '}
          <a href="#" className="font-medium text-white transition hover:text-cyan-300">
            Crie uma agora
          </a>
        </p>

        <div className="mt-6 rounded-2xl border border-amber-700 bg-amber-950/50 p-4 text-sm text-amber-300">
          <strong>Credenciais de teste:</strong><br />
          E-mail: admin@example.com<br />
          Senha: 123456
        </div>
      </main>
    </div>
  );
}
