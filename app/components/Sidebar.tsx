"use client";

import Link from "next/link";
import { useUser } from "../hooks/useAuth";

export default function Sidebar() {
  const { user } = useUser();

  if (!user) return null;

  return (
    <aside className="w-64 bg-slate-900 p-4 text-slate-100">
      <nav>
        <ul className="space-y-2">
          <li>
            <Link
              href="/notificar"
              className="block w-full rounded p-3 text-left transition hover:bg-slate-800"
            >
              Notificar
            </Link>
          </li>
          <li>
            <Link
              href="/template"
              className="block w-full rounded p-3 text-left transition hover:bg-slate-800"
            >
              Template
            </Link>
          </li>
        </ul>
      </nav>
    </aside>
  );
}
