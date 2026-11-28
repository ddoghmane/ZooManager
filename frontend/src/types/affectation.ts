export interface Affectation {
  id_affectation: number;
  date_debut: string;
  date_fin: string | null;
  motif: string | null;
  id_animal: number;
  id_habitat: number;
  nom_animal: string;
  nom_habitat: string;
}
