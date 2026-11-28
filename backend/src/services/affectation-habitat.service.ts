import type { ResultSetHeader, RowDataPacket } from "mysql2";
import database from "../config/database";

export interface AffectationHabitat extends RowDataPacket {
  id_affectation: number;
  date_debut: string;
  date_fin: string | null;
  motif: string | null;
  id_animal: number;
  id_habitat: number;
  nom_animal: string;
  nom_habitat: string;
}

export interface NouvelleAffectation {
  date_debut: string;
  date_fin?: string | null;
  motif?: string | null;
  id_animal: number;
  id_habitat: number;
}

export async function getAllAffectations(): Promise<AffectationHabitat[]> {
  const [rows] = await database.query<AffectationHabitat[]>(
    `SELECT
      af.id_affectation,
      af.date_debut,
      af.date_fin,
      af.motif,
      af.id_animal,
      af.id_habitat,
      a.nom AS nom_animal,
      h.nom_habitat
    FROM affectation_habitat af
    INNER JOIN animal a ON af.id_animal = a.id_animal
    INNER JOIN habitat h ON af.id_habitat = h.id_habitat
    ORDER BY af.date_debut DESC`
  );

  return rows;
}

export async function createAffectation(
  affectation: NouvelleAffectation
): Promise<number> {
  const [result] = await database.execute<ResultSetHeader>(
    `INSERT INTO affectation_habitat (
      date_debut, date_fin, motif, id_animal, id_habitat
    ) VALUES (?, ?, ?, ?, ?)`,
    [
      affectation.date_debut,
      affectation.date_fin ?? null,
      affectation.motif ?? null,
      affectation.id_animal,
      affectation.id_habitat,
    ]
  );

  return result.insertId;
}

export async function updateAffectation(
  id: number,
  affectation: NouvelleAffectation
): Promise<boolean> {
  const [result] = await database.execute<ResultSetHeader>(
    `UPDATE affectation_habitat
     SET date_debut = ?, date_fin = ?, motif = ?,
         id_animal = ?, id_habitat = ?
     WHERE id_affectation = ?`,
    [
      affectation.date_debut,
      affectation.date_fin ?? null,
      affectation.motif ?? null,
      affectation.id_animal,
      affectation.id_habitat,
      id,
    ]
  );

  return result.affectedRows > 0;
}

export async function deleteAffectation(id: number): Promise<boolean> {
  const [result] = await database.execute<ResultSetHeader>(
    "DELETE FROM affectation_habitat WHERE id_affectation = ?",
    [id]
  );

  return result.affectedRows > 0;
}
