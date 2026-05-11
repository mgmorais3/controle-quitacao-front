"use client";

import { useUser } from "../hooks/useAuth";

export default function Sidebar() {
  const { user } = useUser();

  if (!user) return null;

  return (
    <aside className="w-64 bg-slate-900 text-slate-100 p-4">
      <nav>
        <ul className="space-y-2">
          <li>
            <button type="button" className="w-full rounded p-3 text-left transition hover:bg-slate-800">
              Associados
            </button>
          </li>
          <li>
            <button type="button" className="w-full rounded p-3 text-left transition hover:bg-slate-800">
              Template
            </button>
          </li>
        </ul>
      </nav>
    </aside>
  );
}