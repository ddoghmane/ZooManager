
import type { ResultSetHeader, RowDataPacket } from "mysql2";
import database from "../config/database";

export interface Animal extends RowDataPacket {
  id_animal: number;
  nom: string;
  sexe: string | null;
  date_de_naissance: string | null;
  date_arrivee: string | null;
  origine: string | null;
  statut: string;
  description_individuelle: string | null;
  visible_visiteurs: number;
  id_espece: number;
  nom_commun: string;
  nom_scientifique: string;
}

export interface NouvelAnimal {
  nom: string;
  sexe?: string | null;
  date_de_naissance?: string | null;
  date_arrivee?: string | null;
  origine?: string | null;
  statut: string;
  description_individuelle?: string | null;
  visible_visiteurs?: number;
  id_espece: number;
}

export async function getAllAnimaux(): Promise<Animal[]> {
  const [rows] = await database.query<Animal[]>(
    `SELECT
      a.id_animal,
      a.nom,
      a.sexe,
      a.date_de_naissance,
      a.date_arrivee,
      a.origine,
      a.statut,
      a.description_individuelle,
      a.visible_visiteurs,
      a.id_espece,
      e.nom_commun,
      e.nom_scientifique
    FROM animal a
    INNER JOIN espece e ON a.id_espece = e.id_espece
    ORDER BY a.nom ASC`
  );

  return rows;
}

export async function createAnimal(
  animal: NouvelAnimal
): Promise<number> {
  const [result] = await database.execute<ResultSetHeader>(
    `INSERT INTO animal (
      nom,
      sexe,
      date_de_naissance,
      date_arrivee,
      origine,
      statut,
      description_individuelle,
      visible_visiteurs,
      id_espece
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      animal.nom,
      animal.sexe ?? null,
      animal.date_de_naissance ?? null,
      animal.date_arrivee ?? null,
      animal.origine ?? null,
      animal.statut,
      animal.description_individuelle ?? null,
      animal.visible_visiteurs ?? 0,
      animal.id_espece,
    ]
  );

  return result.insertId;
}

export async function updateAnimal(
  id: number,
  animal: NouvelAnimal
): Promise<boolean> {
  const [result] = await database.execute<ResultSetHeader>(
    `UPDATE animal
     SET
       nom = ?,
       sexe = ?,
       date_de_naissance = ?,
       date_arrivee = ?,
       origine = ?,
       statut = ?,
       description_individuelle = ?,
       visible_visiteurs = ?,
       id_espece = ?
     WHERE id_animal = ?`,
    [
      animal.nom,
      animal.sexe ?? null,
      animal.date_de_naissance ?? null,
      animal.date_arrivee ?? null,
      animal.origine ?? null,
      animal.statut,
      animal.description_individuelle ?? null,
      animal.visible_visiteurs ?? 0,
      animal.id_espece,
      id,
    ]
  );

  return result.affectedRows > 0;
}

export async function deleteAnimal(id: number): Promise<boolean> {
  const [result] = await database.execute<ResultSetHeader>(
    "DELETE FROM animal WHERE id_animal = ?",
    [id]
  );

  return result.affectedRows > 0;
}

