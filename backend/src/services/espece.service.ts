import type { ResultSetHeader, RowDataPacket } from "mysql2";
import database from "../config/database";

export interface Espece extends RowDataPacket {
  id_espece: number;
  nom_commun: string;
  nom_scientifique: string;
  famille: string | null;
  statut_conservation: string | null;
  description_espece: string | null;
}

export interface NouvelleEspece {
  nom_commun: string;
  nom_scientifique: string;
  famille?: string | null;
  statut_conservation?: string | null;
  description_espece?: string | null;
}

export async function getAllEspeces(): Promise<Espece[]> {
  const [rows] = await database.query<Espece[]>(
    `SELECT
      id_espece,
      nom_commun,
      nom_scientifique,
      famille,
      statut_conservation,
      description_espece
    FROM espece
    ORDER BY nom_commun ASC`
  );

  return rows;
}

export async function createEspece(
  espece: NouvelleEspece
): Promise<number> {
  const [result] = await database.execute<ResultSetHeader>(
    `INSERT INTO espece (
      nom_commun,
      nom_scientifique,
      famille,
      statut_conservation,
      description_espece
    ) VALUES (?, ?, ?, ?, ?)`,
    [
      espece.nom_commun,
      espece.nom_scientifique,
      espece.famille ?? null,
      espece.statut_conservation ?? null,
      espece.description_espece ?? null,
    ]
  );

  return result.insertId;
}

export async function updateEspece(
  id: number,
  espece: NouvelleEspece
): Promise<boolean> {
  const [result] = await database.execute<ResultSetHeader>(
    `UPDATE espece
     SET
       nom_commun = ?,
       nom_scientifique = ?,
       famille = ?,
       statut_conservation = ?,
       description_espece = ?
     WHERE id_espece = ?`,
    [
      espece.nom_commun,
      espece.nom_scientifique,
      espece.famille ?? null,
      espece.statut_conservation ?? null,
      espece.description_espece ?? null,
      id,
    ]
  );

  return result.affectedRows > 0;
}

export async function deleteEspece(
  id: number
): Promise<boolean> {
  const [result] = await database.execute<ResultSetHeader>(
    "DELETE FROM espece WHERE id_espece = ?",
    [id]
  );

  return result.affectedRows > 0;
}
