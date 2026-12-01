import "./Connexion.css";

import { useState, type FormEvent } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

import {
  LockKeyhole,
  Mail,
  Eye,
  EyeOff,
  Leaf,
  PawPrint,
  ArrowRight,
} from "lucide-react";

import { useAuth } from "../../contexts/AuthContext";

export default function Connexion() {
  const navigate = useNavigate();
  const { connexion } = useAuth();

  const [email, setEmail] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [afficherMotDePasse, setAfficherMotDePasse] = useState(false);
  const [erreur, setErreur] = useState("");
  const [chargement, setChargement] = useState(false);

  async function gererConnexion(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErreur("");
    setChargement(true);

    try {
      await connexion(email.trim(), motDePasse);
      navigate("/", { replace: true });
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        setErreur(
          error.response?.data?.message ||
            "Impossible de se connecter. Vérifiez vos identifiants."
        );
      } else {
        setErreur("Une erreur inattendue est survenue.");
      }
    } finally {
      setChargement(false);
    }
  }

  return (
    <main className="connexion-page">
      <section className="connexion-carte">
        <div className="connexion-logo">
          <div className="connexion-logo-icone">
            <Leaf size={30} />
          </div>
          <h1>ZooManager</h1>
          <p>GESTION ZOOLOGIQUE PROFESSIONNELLE</p>
        </div>

        <div className="connexion-titre">
          <h2>Bienvenue</h2>
          <p>Connectez-vous à votre espace professionnel.</p>
        </div>

        <form onSubmit={gererConnexion}>
          <div className="connexion-champ">
            <label htmlFor="email">Adresse e-mail</label>
            <div className="connexion-input">
              <Mail size={18} />
              <input
                id="email"
                type="email"
                placeholder="votre@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="username"
                required
              />
            </div>
          </div>

          <div className="connexion-champ">
            <label htmlFor="mot-de-passe">Mot de passe</label>
            <div className="connexion-input">
              <LockKeyhole size={18} />
              <input
                id="mot-de-passe"
                type={afficherMotDePasse ? "text" : "password"}
                placeholder="Votre mot de passe"
                value={motDePasse}
                onChange={(e) => setMotDePasse(e.target.value)}
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                className="connexion-afficher"
                onClick={() =>
                  setAfficherMotDePasse(!afficherMotDePasse)
                }
                aria-label={
                  afficherMotDePasse
                    ? "Masquer le mot de passe"
                    : "Afficher le mot de passe"
                }
              >
                {afficherMotDePasse ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>
          </div>

          {erreur && (
            <div className="connexion-erreur" role="alert">
              {erreur}
            </div>
          )}

          <button
            type="submit"
            className="connexion-bouton"
            disabled={chargement}
          >
            {chargement ? "Connexion en cours..." : "Se connecter"}
          </button>
        </form>

        <div className="connexion-visiteurs">
          <div className="connexion-visiteurs-icone">
            <PawPrint size={22} />
          </div>

          <div className="connexion-visiteurs-texte">
            <strong>Vous êtes visiteur ?</strong>
            <span>Partez à la découverte de notre zoo et de ses animaux.</span>
          </div>

          <Link
            to="/visiteurs"
            className="connexion-visiteurs-lien"
            aria-label="Découvrir le zoo, espace visiteurs"
          >
            Découvrir le zoo
            <ArrowRight size={17} />
          </Link>
        </div>

        <div className="connexion-pied">
          <LockKeyhole size={14} />
          <span>Accès réservé au personnel autorisé</span>
        </div>
      </section>

      <p className="connexion-copyright">
        © {new Date().getFullYear()} ZooManager — Gestion et protection du vivant
      </p>
    </main>
  );
}
