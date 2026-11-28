export interface Habitat {
  id_habitat: number;
  nom_habitat: string;
  type_habitat: string | null;
  superficie_m2: string | number | null;
  localisation: string | null;
  description: string | null;
  statut_habitat: string;
}
