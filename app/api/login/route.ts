import { NextResponse } from "next/server";
import { SignJWT } from "jose";
import { EnvConfig } from "@/lib/auth/EnvConfig";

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

  if (!senha) {
    return NextResponse.json({ error: "Informe a senha." }, { status: 400 });
  }

  if (email && !emailPattern.test(email)) {
    return NextResponse.json({ error: "Informe um e-mail válido." }, { status: 400 });
  }

  if (telefone && !phonePattern.test(telefone)) {
    return NextResponse.json({ error: "Informe um telefone válido." }, { status: 400 });
  }

  const user = getUserByCredentials(email || undefined, telefone || undefined, senha);
  if (!user) {
    return NextResponse.json({ error: "E-mail/telefone ou senha inválidos." }, { status: 401 });
  }

  const token = await new SignJWT({
    sub: user.id,
    name: user.nome,
    email: user.email,
    telefone: user.telefone,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(new TextEncoder().encode(EnvConfig.secretKey));

  const response = NextResponse.json({
    user: {
      id: user.id,
      nome: user.nome,
      email: user.email,
      telefone: user.telefone,
    },
    token,
  });

  response.cookies.set("auth_token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  return response;
}
