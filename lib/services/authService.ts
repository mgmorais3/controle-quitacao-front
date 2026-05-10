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
  return apiFetch<AuthLoginResponse>("/api/login", {
    method: "POST",
    credentials: "include",
    body: JSON.stringify(credentials),
  });
}

export async function fetchCurrentUser() {
  return apiFetch<AuthMeResponse>("/api/auth/me", {
    method: "GET",
    credentials: "include",
  });
}
