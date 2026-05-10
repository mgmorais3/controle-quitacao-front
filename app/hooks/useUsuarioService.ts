"use client";

import { useMutation } from "@tanstack/react-query";
import { createUsuario, type UsuarioCreatePayload } from "@/lib/services/usuarioService";

export function useCreateUsuario() {
  const mutation = useMutation({
    mutationFn: async (payload: UsuarioCreatePayload) => createUsuario(payload),
  });

  return {
    createUsuario: mutation.mutateAsync,
    data: mutation.data,
    error: mutation.error,
    isCreating: mutation.isPending,
  };
}
