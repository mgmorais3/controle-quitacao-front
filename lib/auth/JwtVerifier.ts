import { jwtVerify } from "jose";
import { EnvConfig } from "./EnvConfig";
import { JwtPayload } from "./types";

export class JwtVerifier {
  static async verify(token: string): Promise<JwtPayload> {
    const secret = new TextEncoder().encode(EnvConfig.secretKey);
    const { payload } = await jwtVerify(token, secret);
    return payload as JwtPayload;
  }
}
