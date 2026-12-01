import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

import type { ReactNode } from "react";

import {
  connecter,
  deconnecter,
  recupererUtilisateur,
  estConnecte,
} from "../services/auth.service";

import type { Utilisateur } from "../services/auth.service";
interface AuthContextType {
  utilisateur: Utilisateur | null;
  chargement: boolean;
  connexion: (email: string, mot_de_passe: string) => Promise<void>;
  deconnexion: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [utilisateur, setUtilisateur] = useState<Utilisateur | null>(null);
  const [chargement, setChargement] = useState(true);

  useEffect(() => {
    const utilisateurStocke = recupererUtilisateur();

    if (estConnecte() && utilisateurStocke) {
      setUtilisateur(utilisateurStocke);
    } else {
      deconnecter();
    }

    setChargement(false);
  }, []);

  async function connexion(email: string, mot_de_passe: string) {
    const utilisateurConnecte = await connecter(email, mot_de_passe);
    setUtilisateur(utilisateurConnecte);
  }

  function deconnexion() {
    deconnecter();
    setUtilisateur(null);
  }

  return (
    <AuthContext.Provider
      value={{
        utilisateur,
        chargement,
        connexion,
        deconnexion,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const contexte = useContext(AuthContext);

  if (!contexte) {
    throw new Error("useAuth doit être utilisé dans AuthProvider.");
  }

  return contexte;
}
