import type { ResultSetHeader, RowDataPacket } from "mysql2";
import database from "../config/database";

export interface Comportement extends RowDataPacket {
  id_comportement: number;
  libelle_comportement: string;
  categorie_comportement: string | null;
  description_comportement: string | null;
}

export interface NouveauComportement {
  libelle_comportement: string;
  categorie_comportement?: string | null;
  description_comportement?: string | null;
}

// GET : récupérer tous les comportements
export async function getAllComportements(): Promise<Comportement[]> {
  const [rows] = await database.query<Comportement[]>(
    `SELECT
      id_comportement,
      libelle_comportement,
      categorie_comportement,
      description_comportement
    FROM comportement
    ORDER BY libelle_comportement ASC`
  );

  return rows;
}

// POST : créer un comportement
export async function createComportement(
  comportement: NouveauComportement
): Promise<number> {
  const [result] = await database.execute<ResultSetHeader>(
    `INSERT INTO comportement (
      libelle_comportement,
      categorie_comportement,
      description_comportement
    ) VALUES (?, ?, ?)`,
    [
      comportement.libelle_comportement,
      comportement.categorie_comportement ?? null,
      comportement.description_comportement ?? null,
    ]
  );

  return result.insertId;
}

// PUT : modifier un comportement
export async function updateComportement(
  id: number,
  comportement: NouveauComportement
): Promise<boolean> {
  const [result] = await database.execute<ResultSetHeader>(
    `UPDATE comportement
     SET
       libelle_comportement = ?,
       categorie_comportement = ?,
       description_comportement = ?
     WHERE id_comportement = ?`,
    [
      comportement.libelle_comportement,
      comportement.categorie_comportement ?? null,
      comportement.description_comportement ?? null,
      id,
    ]
  );

  return result.affectedRows > 0;
}

// DELETE : supprimer un comportement
export async function deleteComportement(id: number): Promise<boolean> {
  const [result] = await database.execute<ResultSetHeader>(
    "DELETE FROM comportement WHERE id_comportement = ?",
    [id]
  );

  return result.affectedRows > 0;
}
