import type { ResultSetHeader, RowDataPacket } from "mysql2";
import database from "../config/database";

export interface ObservationComportement extends RowDataPacket {
  id_observation: number;
  date_observation: string;
  intensite: string | null;
  contexte_observation: string | null;
  commentaire_analyse: string | null;
  id_animal: number;
  id_comportement: number;
  nom_animal: string;
  libelle_comportement: string;
}

export interface NouvelleObservation {
  date_observation?: string;
  intensite?: string | null;
  contexte_observation?: string | null;
  commentaire_analyse?: string | null;
  id_animal: number;
  id_comportement: number;
}

// GET : récupérer toutes les observations
export async function getAllObservations(): Promise<ObservationComportement[]> {
  const [rows] = await database.query<ObservationComportement[]>(
    `SELECT
      o.id_observation,
      o.date_observation,
      o.intensite,
      o.contexte_observation,
      o.commentaire_analyse,
      o.id_animal,
      o.id_comportement,
      a.nom AS nom_animal,
      c.libelle_comportement
    FROM observation_comportement o
    INNER JOIN animal a ON o.id_animal = a.id_animal
    INNER JOIN comportement c ON o.id_comportement = c.id_comportement
    ORDER BY o.date_observation DESC`
  );

  return rows;
}

// POST : créer une observation
export async function createObservation(
  observation: NouvelleObservation
): Promise<number> {
  const [result] = await database.execute<ResultSetHeader>(
    `INSERT INTO observation_comportement (
      date_observation,
      intensite,
      contexte_observation,
      commentaire_analyse,
      id_animal,
      id_comportement
    ) VALUES (COALESCE(?, CURRENT_TIMESTAMP), ?, ?, ?, ?, ?)`,
    [
      observation.date_observation ?? null,
      observation.intensite ?? null,
      observation.contexte_observation ?? null,
      observation.commentaire_analyse ?? null,
      observation.id_animal,
      observation.id_comportement,
    ]
  );

  return result.insertId;
}

// PUT : modifier une observation
export async function updateObservation(
  id: number,
  observation: NouvelleObservation
): Promise<boolean> {
  const [result] = await database.execute<ResultSetHeader>(
    `UPDATE observation_comportement
     SET
       date_observation = COALESCE(?, date_observation),
       intensite = ?,
       contexte_observation = ?,
       commentaire_analyse = ?,
       id_animal = ?,
       id_comportement = ?
     WHERE id_observation = ?`,
    [
      observation.date_observation ?? null,
      observation.intensite ?? null,
      observation.contexte_observation ?? null,
      observation.commentaire_analyse ?? null,
      observation.id_animal,
      observation.id_comportement,
      id,
    ]
  );

  return result.affectedRows > 0;
}

// DELETE : supprimer une observation
export async function deleteObservation(id: number): Promise<boolean> {
  const [result] = await database.execute<ResultSetHeader>(
    "DELETE FROM observation_comportement WHERE id_observation = ?",
    [id]
  );

  return result.affectedRows > 0;
}
