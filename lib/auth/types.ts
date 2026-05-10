export type LoginCredentials = {
  email?: string;
  telefone?: string;
  password: string;
};

export type AuthResponse = {
  token: string;
  user: Record<string, unknown>;
};

export type JwtPayload = {
  sub?: string;
  email?: string;
  name?: string;
  exp?: number;
  iat?: number;
  [key: string]: unknown;
};
