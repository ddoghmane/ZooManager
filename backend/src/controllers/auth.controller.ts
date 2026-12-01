
import { Request, Response } from "express";
import {
  trouverUtilisateurParEmail,
  verifierMotDePasse,
} from "../services/utilisateur.service";
import { creerJeton } from "../config/jwt";

export async function connexion(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const { email, mot_de_passe } = req.body;

    if (
      typeof email !== "string" ||
      typeof mot_de_passe !== "string" ||
      !email.trim() ||
      !mot_de_passe
    ) {
      res.status(400).json({
        success: false,
        message: "Adresse e-mail et mot de passe obligatoires.",
      });
      return;
    }

    const utilisateur = await trouverUtilisateurParEmail(
      email.trim().toLowerCase()
    );

    if (!utilisateur || !utilisateur.actif) {
      res.status(401).json({
        success: false,
        message: "Identifiants incorrects ou compte désactivé.",
      });
      return;
    }

    const motDePasseValide = await verifierMotDePasse(
      mot_de_passe,
      utilisateur.mot_de_passe
    );

    if (!motDePasseValide) {
      res.status(401).json({
        success: false,
        message: "Identifiants incorrects ou compte désactivé.",
      });
      return;
    }

    const token = creerJeton({
      id_utilisateur: utilisateur.id_utilisateur,
      email: utilisateur.email,
      role: utilisateur.role,
    });

    res.json({
      success: true,
      message: "Connexion réussie.",
      token,
      utilisateur: {
        id_utilisateur: utilisateur.id_utilisateur,
        nom: utilisateur.nom,
        email: utilisateur.email,
        role: utilisateur.role,
      },
    });
  } catch (error) {
    console.error("Erreur de connexion :", error);

    res.status(500).json({
      success: false,
      message: "Une erreur est survenue pendant la connexion.",
    });
  }
}

