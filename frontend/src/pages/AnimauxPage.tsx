
import { useEffect, useState } from "react";

import {
  Plus,
  Pencil,
  Trash2,
  X,
  Save,
  PawPrint,
  RefreshCw,
} from "lucide-react";

import {
  getAnimaux,
  createAnimal,
  updateAnimal,
  deleteAnimal,
} from "../services/animal.service";

import type { NouvelAnimal } from "../services/animal.service";

import { getEspeces } from "../services/espece.service";

import type { Animal } from "../types/animal";

import type { Espece } from "../types/espece";

import { useAuth } from "../contexts/AuthContext";

const formulaireInitial: NouvelAnimal = {
  nom: "",
  sexe: "",
  date_de_naissance: "",
  date_arrivee: "",
  origine: "",
  statut: "Actif",
  description_individuelle: "",
  visible_visiteurs: 0,
  id_espece: 0,
};

export default function AnimauxPage() {
  const { utilisateur } = useAuth();
  const estAdmin = utilisateur?.role === "admin";

  const [animaux, setAnimaux] = useState<Animal[]>([]);
  const [especes, setEspeces] = useState<Espece[]>([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState("");
  const [afficherFormulaire, setAfficherFormulaire] = useState(false);
  const [formulaire, setFormulaire] =
    useState<NouvelAnimal>(formulaireInitial);
  const [enregistrement, setEnregistrement] = useState(false);
  const [animalEnCoursEdition, setAnimalEnCoursEdition] =
    useState<number | null>(null);

  async function chargerDonnees() {
    setChargement(true);
    setErreur("");

    try {
      const [animauxRecus, especesRecues] = await Promise.all([
        getAnimaux(),
        getEspeces(),
      ]);

      setAnimaux(animauxRecus);
      setEspeces(especesRecues);
    } catch (error) {
      console.error("Erreur lors du chargement des animaux :", error);
      setErreur(
        "Impossible de charger les données. Vérifiez le backend."
      );
    } finally {
      setChargement(false);
    }
  }

  useEffect(() => {
    void chargerDonnees();
  }, []);

  function modifierChamp(
    evenement: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) {
    const { name, value } = evenement.target;

    setFormulaire((precedent) => ({
      ...precedent,
      [name]: name === "id_espece" ? Number(value) : value,
    }));
  }

  function commencerModification(animal: Animal) {
    setAnimalEnCoursEdition(animal.id_animal);

    setFormulaire({
      nom: animal.nom,
      sexe: animal.sexe ?? "",
      date_de_naissance:
        animal.date_de_naissance?.slice(0, 10) ?? "",
      date_arrivee: animal.date_arrivee?.slice(0, 10) ?? "",
      origine: animal.origine ?? "",
      statut: animal.statut,
      description_individuelle:
        animal.description_individuelle ?? "",
      visible_visiteurs: animal.visible_visiteurs ?? 0,
      id_espece: animal.id_espece,
    });

    setAfficherFormulaire(true);
    setErreur("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function annulerFormulaire() {
    setAfficherFormulaire(false);
    setAnimalEnCoursEdition(null);
    setFormulaire(formulaireInitial);
    setErreur("");
  }

  async function supprimerAnimal(animal: Animal) {
    if (!estAdmin) return;

    const confirmation = window.confirm(
      `Voulez-vous vraiment supprimer ${animal.nom} ?`
    );

    if (!confirmation) return;

    try {
      setErreur("");
      await deleteAnimal(animal.id_animal);
      await chargerDonnees();
    } catch (error) {
      console.error("Erreur de suppression :", error);
      setErreur(`Impossible de supprimer ${animal.nom}.`);
    }
  }

  async function soumettreFormulaire(
    evenement: React.FormEvent<HTMLFormElement>
  ) {
    evenement.preventDefault();
    setEnregistrement(true);
    setErreur("");

    const donneesAnimal: NouvelAnimal = {
      ...formulaire,
      sexe: formulaire.sexe || null,
      date_de_naissance: formulaire.date_de_naissance || null,
      date_arrivee: formulaire.date_arrivee || null,
      origine: formulaire.origine || null,
      description_individuelle:
        formulaire.description_individuelle || null,
      visible_visiteurs: formulaire.visible_visiteurs === 1 ? 1 : 0,
    };

    try {
      if (animalEnCoursEdition !== null) {
        await updateAnimal(animalEnCoursEdition, donneesAnimal);
      } else {
        await createAnimal(donneesAnimal);
      }

      annulerFormulaire();
      await chargerDonnees();
    } catch (error) {
      console.error("Erreur d'enregistrement :", error);
      setErreur(
        "Impossible d'enregistrer l'animal. Vérifiez les informations saisies."
      );
    } finally {
      setEnregistrement(false);
    }
  }

  return (
    <div className="module-page animals-page">
      <div className="animals-header">
        <div>
          <div className="page-eyebrow">
            GESTION DU PARC ANIMALIER
          </div>

          <h1>Nos animaux</h1>

          <p>
            Consultez et gérez les animaux enregistrés dans votre
            établissement.
          </p>
        </div>

        <button
          type="button"
          className="primary-button"
          onClick={() => {
            if (afficherFormulaire) {
              annulerFormulaire();
            } else {
              setAnimalEnCoursEdition(null);
              setFormulaire(formulaireInitial);
              setAfficherFormulaire(true);
            }
          }}
        >
          {afficherFormulaire ? (
            <X size={18} />
          ) : (
            <Plus size={18} />
          )}

          {afficherFormulaire
            ? "Fermer le formulaire"
            : "Ajouter un animal"}
        </button>
      </div>

      <div className="animal-summary">
        <div className="animal-summary-icon">
          <PawPrint size={23} />
        </div>

        <div>
          <strong>{chargement ? "…" : animaux.length}</strong>
          <span>Animaux enregistrés</span>
        </div>
      </div>

      {erreur && (
        <div className="alert-error" role="alert">
          {erreur}
        </div>
      )}

      {afficherFormulaire && (
        <form className="animal-form" onSubmit={soumettreFormulaire}>
          <div className="animal-form-header">
            <div>
              <span className="page-eyebrow">FICHE ANIMAL</span>

              <h2>
                {animalEnCoursEdition !== null
                  ? "Modifier un animal"
                  : "Nouvel animal"}
              </h2>
            </div>

            <button
              type="button"
              className="form-close-button"
              onClick={annulerFormulaire}
              aria-label="Fermer"
            >
              <X size={19} />
            </button>
          </div>

          <div className="animal-form-grid">
            <label>
              Nom *
              <input
                name="nom"
                value={formulaire.nom}
                onChange={modifierChamp}
                placeholder="Ex. Simba"
                required
              />
            </label>

            <label>
              Espèce *
              <select
                name="id_espece"
                value={formulaire.id_espece}
                onChange={modifierChamp}
                required
              >
                <option value={0} disabled>
                  Choisir une espèce
                </option>

                {especes.map((espece) => (
                  <option
                    key={espece.id_espece}
                    value={espece.id_espece}
                  >
                    {espece.nom_commun} ({espece.nom_scientifique})
                  </option>
                ))}
              </select>
            </label>

            <label>
              Sexe
              <select
                name="sexe"
                value={formulaire.sexe ?? ""}
                onChange={modifierChamp}
              >
                <option value="">Non renseigné</option>
                <option value="Mâle">Mâle</option>
                <option value="Femelle">Femelle</option>
              </select>
            </label>

            <label>
              Statut *
              <input
                name="statut"
                value={formulaire.statut}
                onChange={modifierChamp}
                required
              />
            </label>

            <label>
              Date de naissance
              <input
                type="date"
                name="date_de_naissance"
                value={formulaire.date_de_naissance ?? ""}
                onChange={modifierChamp}
              />
            </label>

            <label>
              Date d'arrivée
              <input
                type="date"
                name="date_arrivee"
                value={formulaire.date_arrivee ?? ""}
                onChange={modifierChamp}
              />
            </label>

            <label>
              Origine
              <input
                name="origine"
                value={formulaire.origine ?? ""}
                onChange={modifierChamp}
                placeholder="Lieu ou établissement d'origine"
              />
            </label>

            <label className="form-full-width">
              Description individuelle
              <textarea
                name="description_individuelle"
                value={formulaire.description_individuelle ?? ""}
                onChange={modifierChamp}
                rows={3}
                placeholder="Informations complémentaires sur l'animal..."
              />
            </label>

            <label
              className="form-full-width"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                cursor: "pointer",
                padding: "14px",
                borderRadius: "10px",
                background: "var(--surface-secondary, #f5f7f5)",
              }}
            >
              <input
                type="checkbox"
                checked={formulaire.visible_visiteurs === 1}
                onChange={(evenement) =>
                  setFormulaire((precedent) => ({
                    ...precedent,
                    visible_visiteurs: evenement.target.checked ? 1 : 0,
                  }))
                }
                style={{
                  width: "18px",
                  height: "18px",
                  accentColor: "#27845b",
                  flexShrink: 0,
                }}
              />

              <span>
                <strong>Visible dans l'espace visiteurs</strong>

                <small
                  style={{
                    display: "block",
                    marginTop: "4px",
                    fontWeight: "normal",
                  }}
                >
                  Autoriser l'affichage de cet animal dans la galerie
                  publique du zoo.
                </small>
              </span>
            </label>
          </div>

          <div className="animal-form-footer">
            <button
              type="button"
              className="secondary-button"
              onClick={annulerFormulaire}
            >
              Annuler
            </button>

            <button
              type="submit"
              className="primary-button"
              disabled={enregistrement}
            >
              <Save size={17} />

              {enregistrement
                ? "Enregistrement..."
                : animalEnCoursEdition !== null
                  ? "Enregistrer les modifications"
                  : "Enregistrer l'animal"}
            </button>
          </div>
        </form>
      )}

      <div className="animal-table-card">
        <div className="animal-table-heading">
          <div>
            <h2>Liste des animaux</h2>

            <p>
              Retrouvez ici toutes les fiches de votre parc animalier.
            </p>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              flexWrap: "wrap",
            }}
          >
            <span className="animal-count">
              {animaux.length} animal(aux)
            </span>

            <button
              type="button"
              className="refresh-button"
              onClick={() => void chargerDonnees()}
              disabled={chargement || enregistrement}
            >
              <RefreshCw
                size={15}
                className={chargement ? "spin" : ""}
              />
              Actualiser
            </button>
          </div>
        </div>

        {chargement ? (
          <p className="table-message">
            Chargement des animaux...
          </p>
        ) : animaux.length === 0 ? (
          <div className="empty-state">
            <PawPrint size={35} />
            <h3>Aucun animal enregistré</h3>
            <p>Ajoutez votre premier animal pour commencer.</p>
          </div>
        ) : (
          <div className="animal-table-scroll">
            <table className="animal-table">
              <thead>
                <tr>
                  <th>Nom</th>
                  <th>Espèce</th>
                  <th>Nom scientifique</th>
                  <th>Sexe</th>
                  <th>Statut</th>
                  <th>Visiteurs</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {animaux.map((animal) => (
                  <tr key={animal.id_animal}>
                    <td className="animal-name">{animal.nom}</td>
                    <td>{animal.nom_commun}</td>

                    <td className="scientific-name">
                      {animal.nom_scientifique}
                    </td>

                    <td>{animal.sexe || "—"}</td>

                    <td>
                      <span className="status-tag">
                        {animal.statut}
                      </span>
                    </td>

                    <td>
                      <span
                        className="status-tag"
                        style={{
                          background:
                            animal.visible_visiteurs === 1
                              ? "#e4f4e9"
                              : "#f0f0f0",
                          color:
                            animal.visible_visiteurs === 1
                              ? "#267344"
                              : "#666",
                        }}
                      >
                        {animal.visible_visiteurs === 1
                          ? "Visible"
                          : "Masqué"}
                      </span>
                    </td>

                    <td>
                      <div className="animal-actions">
                        <button
                          type="button"
                          className="animal-btn animal-btn-edit"
                          onClick={() => commencerModification(animal)}
                          title={`Modifier ${animal.nom}`}
                        >
                          <Pencil size={15} />
                          <span>Modifier</span>
                        </button>

                        {estAdmin && (
                          <button
                            type="button"
                            className="animal-btn animal-btn-delete"
                            onClick={() => supprimerAnimal(animal)}
                            title={`Supprimer ${animal.nom}`}
                          >
                            <Trash2 size={15} />
                            <span>Supprimer</span>
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

