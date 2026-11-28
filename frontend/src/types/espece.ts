export interface Espece {
  id_espece: number;
  nom_commun: string;
  nom_scientifique: string;
  famille: string | null;
  statut_conservation: string | null;
  description_espece: string | null;
}
