
import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import api from "../../services/api";
import "../../styles/visiteurs/visiteurs.css";
import "../../styles/visiteurs/especes.css";

interface EspecePublique {
  id_espece: number;
  nom_commun: string;
  nom_scientifique: string;
  famille: string | null;
  statut_conservation: string | null;
  description_espece: string | null;
  alimentation: string | null;
  habitat_naturel: string | null;
  repartition_geographique: string | null;
  description_physique: string | null;
  comportement: string | null;
  reproduction: string | null;
  menaces: string | null;
  anecdotes: string | null;
}

interface ReponseEspece {
  success: boolean;
  data: EspecePublique;
}

export default function FichePedagogique() {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const nomAnimal = searchParams.get("animal");

  const [espece, setEspece] = useState<EspecePublique | null>(null);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState("");

  useEffect(() => {
    let actif = true;

    async function chargerFiche() {
      if (!id || !Number.isInteger(Number(id)) || Number(id) <= 0) {
        setErreur("Identifiant d'espèce invalide.");
        setChargement(false);
        return;
      }

      try {
        const response = await api.get<ReponseEspece>(
          `/public/especes/${id}`
        );

        if (actif) {
          setEspece(response.data.data);
        }
      } catch {
        if (actif) {
          setErreur(
            "Cette fiche pédagogique n'est pas disponible pour le moment."
          );
        }
      } finally {
        if (actif) {
          setChargement(false);
        }
      }
    }

    chargerFiche();

    return () => {
      actif = false;
    };
  }, [id]);

  if (chargement) {
    return (
      <main className="visiteurs-especes">
        <div className="especes-etat">
          Chargement de la fiche pédagogique...
        </div>
      </main>
    );
  }

  if (erreur || !espece) {
    return (
      <main className="visiteurs-especes">
        <div className="especes-etat especes-erreur">
          {erreur || "Fiche introuvable."}
          <p>
            <Link to="/visiteurs/especes" className="espece-lien">
              Retour aux espèces
            </Link>
          </p>
        </div>
      </main>
    );
  }

  const sections = [
    {
      titre: "Description physique",
      contenu: espece.description_physique,
      icone: "✧",
    },
    {
      titre: "Alimentation",
      contenu: espece.alimentation,
      icone: "🌿",
    },
    {
      titre: "Habitat naturel",
      contenu: espece.habitat_naturel,
      icone: "🌳",
    },
    {
      titre: "Répartition géographique",
      contenu: espece.repartition_geographique,
      icone: "🌍",
    },
    {
      titre: "Comportement",
      contenu: espece.comportement,
      icone: "🐾",
    },
    {
      titre: "Reproduction",
      contenu: espece.reproduction,
      icone: "🥚",
    },
    {
      titre: "Menaces",
      contenu: espece.menaces,
      icone: "🛡️",
    },
    {
      titre: "Le saviez-vous ?",
      contenu: espece.anecdotes,
      icone: "💡",
    },
  ].filter((section) => section.contenu?.trim());

  return (
    <main className="visiteurs-especes fiche-pedagogique">
      <header className="fiche-hero">
        <div className="fiche-hero-decoration">✦</div>

        <p className="fiche-surtitre">
          À LA RENCONTRE DU MONDE ANIMAL
        </p>

        {nomAnimal && (
          <p className="fiche-animal-nom">
            À la découverte de {nomAnimal}
          </p>
        )}

        <h1 className="fiche-titre-principal">
          {espece.nom_commun}
        </h1>

        <p className="fiche-nom-scientifique">
          {espece.nom_scientifique}
        </p>

        <div className="fiche-infos-rapides">
          {espece.famille && (
            <span className="fiche-info-badge">
              Famille : <strong>{espece.famille}</strong>
            </span>
          )}

          {espece.statut_conservation && (
            <span className="fiche-info-badge fiche-info-statut">
              Conservation : <strong>{espece.statut_conservation}</strong>
            </span>
          )}
        </div>

        <div className="fiche-separateur">
          <span>✦</span>
        </div>
      </header>

      <div className="especes-contenu fiche-corps">
        <Link to="/visiteurs/especes" className="fiche-retour">
          ← Retour à toutes les espèces
        </Link>

        {espece.description_espece && (
          <section className="fiche-introduction fiche-bloc">
            <p className="fiche-petit-titre">MIEUX LE CONNAÎTRE</p>
            <h2>Présentation de l'espèce</h2>
            <p>{espece.description_espece}</p>
          </section>
        )}

        <div className="fiche-sections">
          {sections.map((section, index) => (
            <section
              className={`fiche-section fiche-carte fiche-carte-${index + 1}`}
              key={section.titre}
            >
              <div className="fiche-section-entete">
                <span className="fiche-section-icone" aria-hidden="true">
                  {section.icone}
                </span>
                <h2>{section.titre}</h2>
              </div>

              <p>{section.contenu}</p>
            </section>
          ))}
        </div>

        <div className="fiche-fin">
          <span>✦</span>
          <p>Protéger la biodiversité, c'est préserver notre avenir.</p>
          <span>✦</span>
        </div>

        <div className="fiche-retour-bas">
          <Link to="/visiteurs/especes" className="fiche-bouton-retour">
            Découvrir les autres espèces
          </Link>
        </div>
      </div>
    </main>
  );
}

