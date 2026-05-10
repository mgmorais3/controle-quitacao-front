import { AuthResponse, JwtPayload, LoginCredentials } from "./types";
import { EnvConfig } from "./EnvConfig";
import { JwtVerifier } from "./JwtVerifier";

export class AuthClient {
  static async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await fetch(EnvConfig.authUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      const payload = await response.json().catch(() => null);
      const message = payload?.error || "Falha ao autenticar.";
      throw new Error(message);
    }

    const data = (await response.json()) as { token: string };
    const verifiedPayload = await JwtVerifier.verify(data.token);

    const user = { ...verifiedPayload };
    delete user.exp;
    delete user.iat;

    return {
      token: data.token,
      user,
    };
  }

  static async validate(token: string): Promise<Record<string, unknown>> {
    const verifiedPayload = await JwtVerifier.verify(token);
    const user = { ...verifiedPayload };
    delete user.exp;
    delete user.iat;

    return user;
  }
}
