import { NextResponse } from "next/server";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^\+?\d{2,3}\s?\(?\d{2}\)?\s?\d{4,5}-\d{4}$/;

const users = [
  {
    id: "1",
    nome: "Ana Pereira",
    email: "ana.pereira@email.com",
    telefone: "+55 11 98765-4321",
    senha: "SenhaSegura123!",
  },
];

type LoginPayload = {
  email?: string;
  telefone?: string;
  senha?: string;
  password?: string;
};

function normalizeText(value?: string) {
  return value?.trim() || "";
}

function getUserByCredentials(email?: string, telefone?: string, senha?: string) {
  if (!senha) {
    return undefined;
  }

  return users.find((user) => {
    const matchedEmail = email ? user.email.toLowerCase() === email.toLowerCase() : false;
    const matchedPhone = telefone ? user.telefone === telefone : false;
    return (matchedEmail || matchedPhone) && user.senha === senha;
  });
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as LoginPayload | null;
  const email = normalizeText(body?.email);
  const telefone = normalizeText(body?.telefone);
  const senha = normalizeText(body?.senha ?? body?.password);

  if (!email && !telefone) {
    return NextResponse.json(
      { error: "Informe e-mail ou telefone e a senha." },
      { status: 400 }
    );
  }

  // Para teste, aceitar qualquer e-mail com senha "123"
  if (senha !== "123") {
    return NextResponse.json(
      { error: "Credenciais inválidas." },
      { status: 401 }
    );
  }

  // Usar e-mail como ID para mock
  const userId = email || telefone || "test";
  const mockUser = {
    id: userId,
    nome: "Usuário Teste",
    email: email || "",
    telefone: telefone || "",
  };

  // Simular token JWT
  const token = `mock-jwt-${userId}-${Date.now()}`;

  const response = NextResponse.json({ user: mockUser, token });
  response.cookies.set("auth_token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 dias
  });

  return response;
}