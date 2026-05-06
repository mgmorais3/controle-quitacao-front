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
    <div>
      <label htmlFor="associate" className="mb-3 block text-sm font-semibold text-zinc-100">
        Selecionar Associado
      </label>
      <select
        id="associate"
        value={selectedId}
        onChange={handleChange}
        className="w-full rounded-2xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-sm text-zinc-100 outline-none transition duration-150 ease-in-out focus:border-zinc-500 focus:ring-2 focus:ring-zinc-700"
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