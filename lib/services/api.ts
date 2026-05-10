export function getApiBaseUrl() {
  // Em desenvolvimento, use caminhos relativos para passar pelo proxy Next.js
  if (process.env.NODE_ENV !== 'production') {
    return '';
  }

  const apiBase = process.env.NEXT_PUBLIC_URL_API || process.env.URL_API;

  if (!apiBase) {
    throw new Error(
      "A variável de ambiente da API não está configurada. Defina NEXT_PUBLIC_URL_API ou URL_API."
    );
  }

  return apiBase.replace(/\/+$/, "");
}

export async function apiFetch<T>(path: string, options: RequestInit = {}) {
  const url = `${getApiBaseUrl()}${path.startsWith("/") ? path : `/${path}`}`;
  const response = await fetch(url, {
    mode: 'cors',
    credentials: 'include',
    headers: {
      "Content-Type": "application/json",
      ...(options.headers ?? {}),
    },
    ...options,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw new Error(errorData?.message || `Erro ao acessar ${url}`);
  }

  return response.json() as Promise<T>;
}
