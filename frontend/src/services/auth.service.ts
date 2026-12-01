import api from "./api";

export interface Utilisateur {
  id_utilisateur: number;
  nom: string;
  email: string;
  role: "admin" | "soigneur";
}

interface ReponseConnexion {
  success: boolean;
  message: string;
  token: string;
  utilisateur: Utilisateur;
}

export async function connecter(
  email: string,
  mot_de_passe: string
): Promise<Utilisateur> {
  const reponse = await api.post<ReponseConnexion>(
    "/auth/connexion",
    { email, mot_de_passe }
  );

  sessionStorage.setItem("zoomanager_token", reponse.data.token);
  sessionStorage.setItem(
    "zoomanager_utilisateur",
    JSON.stringify(reponse.data.utilisateur)
  );

  return reponse.data.utilisateur;
}

export function deconnecter(): void {
  sessionStorage.removeItem("zoomanager_token");
  sessionStorage.removeItem("zoomanager_utilisateur");
}

export function recupererUtilisateur(): Utilisateur | null {
  const donnees = sessionStorage.getItem("zoomanager_utilisateur");

  if (!donnees) return null;

  try {
    return JSON.parse(donnees) as Utilisateur;
  } catch {
    deconnecter();
    return null;
  }
}

export function estConnecte(): boolean {
  return Boolean(sessionStorage.getItem("zoomanager_token"));
}
