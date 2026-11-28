import type { ResultSetHeader, RowDataPacket } from "mysql2";
import database from "../config/database";

export interface FacteurEnvironnemental extends RowDataPacket {
  id_facteur: number;
  libelle: string;
  categorie: string | null;
  description_facteur: string | null;
  niveau_influence: string | null;
}

export interface NouveauFacteurEnvironnemental {
  libelle: string;
  categorie?: string | null;
  description_facteur?: string | null;
  niveau_influence?: string | null;
}

// GET : récupérer tous les facteurs environnementaux
export async function getAllFacteurs(): Promise<FacteurEnvironnemental[]> {
  const [rows] = await database.query<FacteurEnvironnemental[]>(
    `SELECT
      id_facteur,
      libelle,
      categorie,
      description_facteur,
      niveau_influence
    FROM facteur_environnemental
    ORDER BY libelle ASC`
  );

  return rows;
}

// POST : créer un facteur environnemental
export async function createFacteur(
  facteur: NouveauFacteurEnvironnemental
): Promise<number> {
  const [result] = await database.execute<ResultSetHeader>(
    `INSERT INTO facteur_environnemental (
      libelle,
      categorie,
      description_facteur,
      niveau_influence
    ) VALUES (?, ?, ?, ?)`,
    [
      facteur.libelle,
      facteur.categorie ?? null,
      facteur.description_facteur ?? null,
      facteur.niveau_influence ?? null,
    ]
  );

  return result.insertId;
}

// PUT : modifier un facteur environnemental
export async function updateFacteur(
  id: number,
  facteur: NouveauFacteurEnvironnemental
): Promise<boolean> {
  const [result] = await database.execute<ResultSetHeader>(
    `UPDATE facteur_environnemental
     SET
       libelle = ?,
       categorie = ?,
       description_facteur = ?,
       niveau_influence = ?
     WHERE id_facteur = ?`,
    [
      facteur.libelle,
      facteur.categorie ?? null,
      facteur.description_facteur ?? null,
      facteur.niveau_influence ?? null,
      id,
    ]
  );

  return result.affectedRows > 0;
}

// DELETE : supprimer un facteur environnemental
export async function deleteFacteur(id: number): Promise<boolean> {
  const [result] = await database.execute<ResultSetHeader>(
    "DELETE FROM facteur_environnemental WHERE id_facteur = ?",
    [id]
  );

  return result.affectedRows > 0;
}
