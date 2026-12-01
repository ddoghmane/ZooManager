
import { RowDataPacket, ResultSetHeader } from "mysql2";
import bcrypt from "bcrypt";
import database from "../config/database";

export interface Utilisateur extends RowDataPacket {
  id_utilisateur: number;
  nom: string;
  email: string;
  mot_de_passe: string;
  role: "admin" | "soigneur";
  actif: number;
}

export interface NouvelUtilisateur {
  nom: string;
  email: string;
  mot_de_passe: string;
  role: "admin" | "soigneur";
}

export async function trouverUtilisateurParEmail(
  email: string
): Promise<Utilisateur | null> {
  const [rows] = await database.query<Utilisateur[]>(
    `SELECT id_utilisateur, nom, email, mot_de_passe, role, actif
     FROM utilisateur
     WHERE email = ?
     LIMIT 1`,
    [email]
  );

  return rows[0] ?? null;
}

export async function trouverUtilisateurParId(
  id: number
): Promise<Utilisateur | null> {
  const [rows] = await database.query<Utilisateur[]>(
    `SELECT id_utilisateur, nom, email, mot_de_passe, role, actif
     FROM utilisateur
     WHERE id_utilisateur = ?
     LIMIT 1`,
    [id]
  );

  return rows[0] ?? null;
}

export async function creerUtilisateur(
  utilisateur: NouvelUtilisateur
): Promise<number> {
  const motDePasseHash = await bcrypt.hash(utilisateur.mot_de_passe, 12);

  const [resultat] = await database.execute<ResultSetHeader>(
    `INSERT INTO utilisateur (nom, email, mot_de_passe, role)
     VALUES (?, ?, ?, ?)`,
    [
      utilisateur.nom,
      utilisateur.email,
      motDePasseHash,
      utilisateur.role,
    ]
  );

  return resultat.insertId;
}

export async function verifierMotDePasse(
  motDePasse: string,
  hash: string
): Promise<boolean> {
  return bcrypt.compare(motDePasse, hash);
}

