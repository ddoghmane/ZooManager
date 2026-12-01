
export interface Animal {
  id_animal: number;
  nom: string;
  sexe: string | null;
  date_de_naissance: string | null;
  date_arrivee: string | null;
  origine: string | null;
  statut: string;
  description_individuelle: string | null;
  visible_visiteurs: number;
  id_espece: number;
  nom_commun: string;
  nom_scientifique: string;
}

