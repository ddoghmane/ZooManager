
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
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

interface AnimalPublic {
  id_animal: number;
  nom: string;
  description_individuelle: string | null;
  id_espece: number;
  nom_commun: string;
  nom_scientifique: string;
}

export default function DecouverteEspeces() {
  const [especes, setEspeces] = useState<EspecePublique[]>([]);
  const [animaux, setAnimaux] = useState<AnimalPublic[]>([]);
  const [recherche, setRecherche] = useState("");

  const [chargementEspeces, setChargementEspeces] = useState(true);
  const [chargementAnimaux, setChargementAnimaux] = useState(true);

  const [erreurEspeces, setErreurEspeces] = useState("");
  const [erreurAnimaux, setErreurAnimaux] = useState("");

  useEffect(() => {
    let actif = true;

    async function chargerEspeces() {
      try {
        const response = await api.get<{
          success: boolean;
          data: EspecePublique[];
          count: number;
        }>("/public/especes");

        if (actif) {
          setEspeces(response.data.data);
        }
      } catch {
        if (actif) {
          setErreurEspeces(
            "Impossible de charger les espèces pour le moment."
          );
        }
      } finally {
        if (actif) {
          setChargementEspeces(false);
        }
      }
    }

    async function chargerAnimaux() {
      try {
        const response = await api.get<{
          success: boolean;
          data: AnimalPublic[];
          count: number;
        }>("/public/animaux");

        if (actif) {
          setAnimaux(response.data.data);
        }
      } catch {
        if (actif) {
          setErreurAnimaux(
            "Impossible de charger les pensionnaires pour le moment."
          );
        }
      } finally {
        if (actif) {
          setChargementAnimaux(false);
        }
      }
    }

    chargerEspeces();
    chargerAnimaux();

    return () => {
      actif = false;
    };
  }, []);

  const terme = recherche.toLocaleLowerCase("fr");

  const animauxFiltres = animaux.filter((animal) =>
    [
      animal.nom,
      animal.nom_commun,
      animal.nom_scientifique,
    ].some((valeur) => valeur.toLocaleLowerCase("fr").includes(terme))
  );

  const especesFiltrees = especes.filter((espece) =>
    [
      espece.nom_commun,
      espece.nom_scientifique,
      espece.famille ?? "",
    ].some((valeur) => valeur.toLocaleLowerCase("fr").includes(terme))
  );

  return (
    <main className="visiteurs visiteurs-especes">
      <section className="especes-hero">
        <span className="visiteurs-eyebrow">
          À la rencontre du vivant
        </span>

        <h1>Découvrez notre monde animal</h1>

        <p>
          Rencontrez les pensionnaires de notre zoo et découvrez
          les espèces extraordinaires qui peuplent notre planète.
        </p>
      </section>

      <section className="especes-contenu">
        <div className="especes-outils">
          <input
            className="especes-recherche"
            type="search"
            placeholder="Rechercher un animal ou une espèce..."
            value={recherche}
            onChange={(event) => setRecherche(event.target.value)}
            aria-label="Rechercher un animal ou une espèce"
          />
        </div>

        <section>
          <div className="especes-outils">
            <div>
              <span className="visiteurs-eyebrow">
                Les habitants du zoo
              </span>
              <h2>Nos pensionnaires</h2>
            </div>

            <span className="especes-compteur">
              {chargementAnimaux
                ? "Chargement..."
                : `${animauxFiltres.length} animal(aux)`}
            </span>
          </div>

          {chargementAnimaux && (
            <div className="especes-etat">
              À la rencontre de nos pensionnaires...
            </div>
          )}

          {!chargementAnimaux && erreurAnimaux && (
            <div className="especes-etat especes-erreur">
              {erreurAnimaux}
            </div>
          )}

          {!chargementAnimaux &&
            !erreurAnimaux &&
            animaux.length === 0 && (
              <div className="especes-etat">
                <h2>Nos pensionnaires arrivent bientôt...</h2>
                <p>
                  Les animaux autorisés par l'équipe du zoo
                  apparaîtront ici.
                </p>
              </div>
            )}

          {!chargementAnimaux &&
            !erreurAnimaux &&
            animaux.length > 0 &&
            animauxFiltres.length === 0 && (
              <div className="especes-etat">
                Aucun pensionnaire ne correspond à votre recherche.
              </div>
            )}

          {!chargementAnimaux &&
            !erreurAnimaux &&
            animauxFiltres.length > 0 && (
              <div className="especes-grille">
                {animauxFiltres.map((animal) => (
                  <article
                    className="espece-carte"
                    key={animal.id_animal}
                  >
                    <div
                      className="espece-carte-image"
                      aria-hidden="true"
                    >
                      ✧
                    </div>

                    <div className="espece-carte-contenu">
                      <span className="espece-carte-famille">
                        Notre pensionnaire
                      </span>

                      <h2>{animal.nom}</h2>

                      <p className="espece-scientifique">
                        {animal.nom_commun} · {animal.nom_scientifique}
                      </p>

                      {animal.description_individuelle && (
                        <p className="espece-description">
                          {animal.description_individuelle}
                        </p>
                      )}

                      <Link
                        to={`/visiteurs/especes/${animal.id_espece}`}
                        className="espece-lien"
                      >
                        Découvrir son espèce →
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
        </section>

        <section>
          <div className="especes-outils">
            <div>
              <span className="visiteurs-eyebrow">
                Comprendre la biodiversité
              </span>
              <h2>Découvrez nos espèces</h2>
            </div>

            <span className="especes-compteur">
              {chargementEspeces
                ? "Chargement..."
                : `${especesFiltrees.length} espèce(s)`}
            </span>
          </div>

          {chargementEspeces && (
            <div className="especes-etat">
              Découverte du monde animal en cours...
            </div>
          )}

          {!chargementEspeces && erreurEspeces && (
            <div className="especes-etat especes-erreur">
              {erreurEspeces}
            </div>
          )}

          {!chargementEspeces &&
            !erreurEspeces &&
            especes.length === 0 && (
              <div className="especes-etat">
                <h2>Les découvertes se préparent...</h2>
                <p>
                  Nos fiches pédagogiques sont en cours de vérification.
                  Elles apparaîtront ici dès leur publication par
                  l'équipe du zoo.
                </p>
              </div>
            )}

          {!chargementEspeces &&
            !erreurEspeces &&
            especes.length > 0 &&
            especesFiltrees.length === 0 && (
              <div className="especes-etat">
                Aucune espèce ne correspond à votre recherche.
              </div>
            )}

          {!chargementEspeces &&
            !erreurEspeces &&
            especesFiltrees.length > 0 && (
              <div className="especes-grille">
                {especesFiltrees.map((espece) => (
                  <article
                    className="espece-carte"
                    key={espece.id_espece}
                  >
                    <div
                      className="espece-carte-image"
                      aria-hidden="true"
                    >
                      ✧
                    </div>

                    <div className="espece-carte-contenu">
                      {espece.famille && (
                        <span className="espece-carte-famille">
                          {espece.famille}
                        </span>
                      )}

                      <h2>{espece.nom_commun}</h2>

                      <p className="espece-scientifique">
                        {espece.nom_scientifique}
                      </p>

                      {espece.description_espece && (
                        <p className="espece-description">
                          {espece.description_espece}
                        </p>
                      )}

                      {espece.statut_conservation && (
                        <span className="espece-statut">
                          {espece.statut_conservation}
                        </span>
                      )}

                      <Link
                        to={`/visiteurs/especes/${espece.id_espece}`}
                        className="espece-lien"
                      >
                        Découvrir cette espèce →
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
        </section>
      </section>
    </main>
  );
}

