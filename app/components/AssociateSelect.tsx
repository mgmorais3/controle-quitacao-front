"use client";

import { useState, useEffect } from "react";

interface Associate {
  id: string;
  name: string;
  phone: string;
  email?: string;
}

export default function AssociateSelect({ onSelect }: { onSelect: (associate: Associate | null) => void }) {
  const [associates, setAssociates] = useState<Associate[]>([]);
  const [selectedId, setSelectedId] = useState<string>("");


    const loadAssociates = () => {
        const stored = localStorage.getItem("associates");
        if (stored) {
            const associados: Associate[] = JSON.parse(stored);
            setAssociates(associados);
        }
    }

  useEffect(() => {
    // eslint-disable-next-line
    loadAssociates();
  }, []);



  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const id = e.target.value;
    setSelectedId(id);
    const associate = associates.find((a) => a.id === id) || null;
    onSelect(associate);
  };

  return (
    <div className="space-y-3">
      <label htmlFor="associate" className="block text-sm font-semibold text-slate-100">
        Selecionar associado
      </label>
      <select
        id="associate"
        value={selectedId}
        onChange={handleChange}
        className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-100 outline-none transition duration-150 ease-in-out focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
      >
        <option value="">Selecione um associado</option>
        {associates.map((associate) => (
          <option key={associate.id} value={associate.id}>
            {associate.name}
          </option>
        ))}
      </select>
    </div>
  );
}