import type { ResultSetHeader, RowDataPacket } from "mysql2";
import database from "../config/database";

export interface Habitat extends RowDataPacket {
  id_habitat: number;
  nom_habitat: string;
  type_habitat: string | null;
  superficie_m2: string | null;
  localisation: string | null;
  description: string | null;
  statut_habitat: string;
}

export interface NouveauHabitat {
  nom_habitat: string;
  type_habitat?: string | null;
  superficie_m2?: number | null;
  localisation?: string | null;
  description?: string | null;
  statut_habitat: string;
}

// GET : récupérer tous les habitats
export async function getAllHabitats(): Promise<Habitat[]> {
  const [rows] = await database.query<Habitat[]>(
    `SELECT
      id_habitat,
      nom_habitat,
      type_habitat,
      superficie_m2,
      localisation,
      description,
      statut_habitat
    FROM habitat
    ORDER BY nom_habitat ASC`
  );

  return rows;
}

// POST : créer un habitat
export async function createHabitat(
  habitat: NouveauHabitat
): Promise<number> {
  const [result] = await database.execute<ResultSetHeader>(
    `INSERT INTO habitat (
      nom_habitat,
      type_habitat,
      superficie_m2,
      localisation,
      description,
      statut_habitat
    ) VALUES (?, ?, ?, ?, ?, ?)`,
    [
      habitat.nom_habitat,
      habitat.type_habitat ?? null,
      habitat.superficie_m2 ?? null,
      habitat.localisation ?? null,
      habitat.description ?? null,
      habitat.statut_habitat,
    ]
  );

  return result.insertId;
}

// PUT : modifier un habitat
export async function updateHabitat(
  id: number,
  habitat: NouveauHabitat
): Promise<boolean> {
  const [result] = await database.execute<ResultSetHeader>(
    `UPDATE habitat
     SET
       nom_habitat = ?,
       type_habitat = ?,
       superficie_m2 = ?,
       localisation = ?,
       description = ?,
       statut_habitat = ?
     WHERE id_habitat = ?`,
    [
      habitat.nom_habitat,
      habitat.type_habitat ?? null,
      habitat.superficie_m2 ?? null,
      habitat.localisation ?? null,
      habitat.description ?? null,
      habitat.statut_habitat,
      id,
    ]
  );

  return result.affectedRows > 0;
}

// DELETE : supprimer un habitat
export async function deleteHabitat(id: number): Promise<boolean> {
  const [result] = await database.execute<ResultSetHeader>(
    "DELETE FROM habitat WHERE id_habitat = ?",
    [id]
  );

  return result.affectedRows > 0;
}
