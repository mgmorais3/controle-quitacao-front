"use client";

import { useState } from "react";
import Link from "next/link";
import { useUser } from "../hooks/useAuth";

export default function TopNav() {
  const [open, setOpen] = useState(false);
  const { user } = useUser();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/60 bg-slate-950/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-lg font-semibold text-slate-100">
          Controle de Quitação
        </Link>

        <div className="flex items-center gap-3">
          {!user ? (
            <nav className="hidden items-center gap-2 md:flex">
              <Link
                href="/login"
                className="rounded-full bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:border-slate-500 hover:bg-slate-800"
              >
                Cadastrar-se
              </Link>
            </nav>
          ) : null}

          {!user ? (
            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-slate-200 transition hover:border-slate-500 md:hidden"
              aria-label="Abrir menu"
            >
              <span aria-hidden="true">{open ? "✕" : "☰"}</span>
            </button>
          ) : null}
        </div>
      </div>

      {!user ? (
        <div className={`overflow-hidden transition-all duration-200 md:hidden ${open ? "max-h-40" : "max-h-0"}`}>
          <div className="space-y-2 border-t border-slate-800 px-4 pb-4 pt-3">
            <Link
              href="/login"
              className="block rounded-2xl bg-cyan-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="block rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm font-semibold text-slate-100 transition hover:border-slate-500 hover:bg-slate-800"
            >
              Cadastrar-se
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
