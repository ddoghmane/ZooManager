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
export interface EspecePublique extends RowDataPacket {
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

export async function getEspecesPubliques(): Promise<EspecePublique[]> {
  const [rows] = await database.query<EspecePublique[]>(
    `SELECT
      e.id_espece,
      e.nom_commun,
      e.nom_scientifique,
      e.famille,
      e.statut_conservation,
      e.description_espece,
      f.alimentation,
      f.habitat_naturel,
      f.repartition_geographique,
      f.description_physique,
      f.comportement,
      f.reproduction,
      f.menaces,
      f.anecdotes
    FROM espece e
    INNER JOIN fiche_pedagogique_espece f
      ON e.id_espece = f.id_espece
    WHERE f.statut_public = 'publie'
    ORDER BY e.nom_commun ASC`
  );

  return rows;
}
export async function getEspecePubliqueParId(
  id: number
): Promise<EspecePublique | null> {
  const [rows] = await database.execute<EspecePublique[]>(
    `SELECT
      e.id_espece,
      e.nom_commun,
      e.nom_scientifique,
      e.famille,
      e.statut_conservation,
      e.description_espece,
      f.alimentation,
      f.habitat_naturel,
      f.repartition_geographique,
      f.description_physique,
      f.comportement,
      f.reproduction,
      f.menaces,
      f.anecdotes
    FROM espece e
    INNER JOIN fiche_pedagogique_espece f
      ON e.id_espece = f.id_espece
    WHERE e.id_espece = ?
      AND f.statut_public = 'publie'
    LIMIT 1`,
    [id]
  );

  return rows[0] ?? null;
}
