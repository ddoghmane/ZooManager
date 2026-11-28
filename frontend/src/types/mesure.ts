export interface Mesure {
  id_mesure: number;
  valeur: string | number;
  unite: string;
  date_heure: string;
  commentaire: string | null;
  id_habitat: number;
  id_facteur: number;
  nom_habitat: string;
  libelle_facteur: string;
}
