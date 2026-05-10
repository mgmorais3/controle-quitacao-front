export class EnvConfig {
  static get authUrl(): string {
    const url = process.env.AUTH_URL;
    if (!url) {
      throw new Error("Missing AUTH_URL in environment variables.");
    }
    return url;
  }

  static get secretKey(): string {
    const secret = process.env.AUTH_SECRET_KEY;
    if (!secret) {
      throw new Error("Missing AUTH_SECRET_KEY in environment variables.");
    }
    return secret;
  }
}
