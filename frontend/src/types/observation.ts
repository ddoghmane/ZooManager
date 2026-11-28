export interface Observation {
  id_observation: number;
  date_observation: string;
  intensite: string | null;
  contexte_observation: string | null;
  commentaire_analyse: string | null;
  id_animal: number;
  id_comportement: number;
  nom_animal: string;
  libelle_comportement: string;
}
