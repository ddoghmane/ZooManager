
import jwt, { JwtPayload, SignOptions } from "jsonwebtoken";
import dotenv from "dotenv";
import { resolve } from "path";

dotenv.config({
  path: resolve(process.cwd(), ".env"),
});

const secret = process.env.JWT_SECRET;

if (!secret) {
  throw new Error("JWT_SECRET est absent du fichier backend/.env");
}

export interface DonneesJeton {
  id_utilisateur: number;
  email: string;
  role: "admin" | "soigneur";
}

export function creerJeton(donnees: DonneesJeton): string {
  const options: SignOptions = {
    expiresIn: (process.env.JWT_EXPIRES_IN || "8h") as SignOptions["expiresIn"],
  };

  return jwt.sign(donnees, secret as string, options);
}

export function verifierJeton(token: string): DonneesJeton {
  const resultat = jwt.verify(token, secret as string);

  if (typeof resultat === "string") {
    throw new Error("Contenu du jeton invalide.");
  }

  const payload = resultat as JwtPayload;

  if (
    typeof payload.id_utilisateur !== "number" ||
    typeof payload.email !== "string" ||
    !["admin", "soigneur"].includes(payload.role)
  ) {
    throw new Error("Données du jeton invalides.");
  }

  return {
    id_utilisateur: payload.id_utilisateur,
    email: payload.email,
    role: payload.role as DonneesJeton["role"],
  };
}

