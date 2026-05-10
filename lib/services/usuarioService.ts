import { apiFetch } from "./api";

export type UsuarioCreatePayload = {
  nome: string;
  organizacao: string;
  email: string;
  telefone: string;
  senha: string;
};

export type UsuarioCreateResponse = {
  message: string;
  user?: unknown;
};

export async function createUsuario(payload: UsuarioCreatePayload) {
  return apiFetch<UsuarioCreateResponse>("/usuario", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
