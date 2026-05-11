import { apiFetch } from "./api";
import type { LoginCredentials } from "@/lib/auth/types";

export type AuthMeResponse = {
  user: Record<string, unknown>;
};

export type AuthLoginResponse = {
  token: string;
  user: Record<string, unknown>;
};

export async function login(credentials: LoginCredentials) {
  const { password, ...rest } = credentials;
  return apiFetch<AuthLoginResponse>("/usuario/login", {
    method: "POST",
    credentials: "include",
    body: JSON.stringify({ ...rest, senha: password }),
  });
}

export async function fetchCurrentUser() {
  return apiFetch<AuthMeResponse>("/usuario/me", {
    method: "GET",
    credentials: "include",
  });
}
