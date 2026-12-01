
import type { RowDataPacket } from "mysql2";
import database from "../config/database";

export interface AnimalPublic extends RowDataPacket {
  id_animal: number;
  nom: string;
  description_individuelle: string | null;
  id_espece: number;
  nom_commun: string;
  nom_scientifique: string;
}

export async function getAnimauxPublics(): Promise<AnimalPublic[]> {
  const [rows] = await database.query<AnimalPublic[]>(
    `SELECT
      a.id_animal,
      a.nom,
      a.description_individuelle,
      a.id_espece,
      e.nom_commun,
      e.nom_scientifique
    FROM animal a
    INNER JOIN espece e ON a.id_espece = e.id_espece
    WHERE a.visible_visiteurs = 1
    ORDER BY e.nom_commun ASC, a.nom ASC`
  );

  return rows;
}

