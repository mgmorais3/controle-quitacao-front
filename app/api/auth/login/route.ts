import { NextResponse } from "next/server";
import { AuthClient } from "@/lib/auth/AuthClient";

export async function POST(request: Request) {
  const body = await request.json();
  const email = body?.email;
  const password = body?.password;

  if (!email || !password) {
    return NextResponse.json({ error: "E-mail e senha são obrigatórios." }, { status: 400 });
  }

  try {
    const auth = await AuthClient.login({ email, password });
    const response = NextResponse.json({ user: auth.user });
    response.cookies.set("auth_token", auth.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return response;
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Erro ao autenticar." },
      { status: 401 }
    );
  }
}
