import { NextResponse } from "next/server";
import { cookies } from "next/headers";

const users = [
  {
    id: "1",
    nome: "Ana Pereira",
    email: "ana.pereira@email.com",
    telefone: "+55 11 98765-4321",
    senha: "SenhaSegura123!",
  },
];

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  if (!token || !token.startsWith("mock-jwt-")) {
    return NextResponse.json({ user: null }, { status: 401 });
  }

  // Extrair user ID do token mock
  const parts = token.split("-");
  if (parts.length < 3) {
    return NextResponse.json({ user: null }, { status: 401 });
  }

  const userId = parts[2];
  // Para teste, criar usuário mock baseado no ID
  const user = {
    id: userId,
    nome: "Usuário Teste",
    email: userId.includes("@") ? userId : "",
    telefone: userId.includes("@") ? "" : userId,
  };

  return NextResponse.json({ user });
}