import type { ResultSetHeader, RowDataPacket } from "mysql2";
import database from "../config/database";

export interface MesureEnvironnementale extends RowDataPacket {
  id_mesure: number;
  valeur: string;
  unite: string;
  date_heure: string;
  commentaire: string | null;
  id_habitat: number;
  id_facteur: number;
  nom_habitat: string;
  libelle_facteur: string;
}

export interface NouvelleMesure {
  valeur: number;
  unite: string;
  date_heure: string;
  commentaire?: string | null;
  id_habitat: number;
  id_facteur: number;
}

export async function getAllMesures(): Promise<MesureEnvironnementale[]> {
  const [rows] = await database.query<MesureEnvironnementale[]>(
    `SELECT
      m.id_mesure,
      m.valeur,
      m.unite,
      m.date_heure,
      m.commentaire,
      m.id_habitat,
      m.id_facteur,
      h.nom_habitat,
      f.libelle AS libelle_facteur
    FROM mesure_environnementale m
    INNER JOIN habitat h ON m.id_habitat = h.id_habitat
    INNER JOIN facteur_environnemental f ON m.id_facteur = f.id_facteur
    ORDER BY m.date_heure DESC`
  );

  return rows;
}

export async function createMesure(mesure: NouvelleMesure): Promise<number> {
  const [result] = await database.execute<ResultSetHeader>(
    `INSERT INTO mesure_environnementale (
      valeur, unite, date_heure, commentaire, id_habitat, id_facteur
    ) VALUES (?, ?, ?, ?, ?, ?)`,
    [
      mesure.valeur,
      mesure.unite,
      mesure.date_heure,
      mesure.commentaire ?? null,
      mesure.id_habitat,
      mesure.id_facteur,
    ]
  );

  return result.insertId;
}

export async function updateMesure(
  id: number,
  mesure: NouvelleMesure
): Promise<boolean> {
  const [result] = await database.execute<ResultSetHeader>(
    `UPDATE mesure_environnementale
     SET valeur = ?, unite = ?, date_heure = ?,
         commentaire = ?, id_habitat = ?, id_facteur = ?
     WHERE id_mesure = ?`,
    [
      mesure.valeur,
      mesure.unite,
      mesure.date_heure,
      mesure.commentaire ?? null,
      mesure.id_habitat,
      mesure.id_facteur,
      id,
    ]
  );

  return result.affectedRows > 0;
}

export async function deleteMesure(id: number): Promise<boolean> {
  const [result] = await database.execute<ResultSetHeader>(
    "DELETE FROM mesure_environnementale WHERE id_mesure = ?",
    [id]
  );

  return result.affectedRows > 0;
}
