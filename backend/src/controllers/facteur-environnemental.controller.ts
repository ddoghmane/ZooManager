import type { Request, Response } from "express";
import {
  createFacteur,
  deleteFacteur,
  getAllFacteurs,
  updateFacteur,
  type NouveauFacteurEnvironnemental,
} from "../services/facteur-environnemental.service";

// GET : récupérer tous les facteurs environnementaux
export async function getFacteurs(
  _req: Request,
  res: Response
): Promise<void> {
  try {
    const facteurs = await getAllFacteurs();

    res.json({
      success: true,
      data: facteurs,
      count: facteurs.length,
    });
  } catch (error) {
    console.error("Erreur récupération facteurs :", error);

    res.status(500).json({
      success: false,
      message: "Impossible de récupérer les facteurs environnementaux.",
    });
  }
}

// POST : créer un facteur environnemental
export async function postFacteur(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const {
      libelle,
      categorie,
      description_facteur,
      niveau_influence,
    } = req.body;

    if (typeof libelle !== "string" || !libelle.trim()) {
      res.status(400).json({
        success: false,
        message: "Le libellé du facteur est obligatoire.",
      });
      return;
    }

    const nouveauFacteur: NouveauFacteurEnvironnemental = {
      libelle: libelle.trim(),
      categorie: categorie ?? null,
      description_facteur: description_facteur ?? null,
      niveau_influence: niveau_influence ?? null,
    };

    const id = await createFacteur(nouveauFacteur);

    res.status(201).json({
      success: true,
      message: "Facteur environnemental créé avec succès.",
      id_facteur: id,
    });
  } catch (error) {
    console.error("Erreur création facteur :", error);

    res.status(500).json({
      success: false,
      message: "Impossible de créer le facteur environnemental.",
    });
  }
}

// PUT : modifier un facteur environnemental
export async function putFacteur(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({
        success: false,
        message: "Identifiant facteur invalide.",
      });
      return;
    }

    const {
      libelle,
      categorie,
      description_facteur,
      niveau_influence,
    } = req.body;

    if (typeof libelle !== "string" || !libelle.trim()) {
      res.status(400).json({
        success: false,
        message: "Le libellé du facteur est obligatoire.",
      });
      return;
    }

    const facteur: NouveauFacteurEnvironnemental = {
      libelle: libelle.trim(),
      categorie: categorie ?? null,
      description_facteur: description_facteur ?? null,
      niveau_influence: niveau_influence ?? null,
    };

    const updated = await updateFacteur(id, facteur);

    if (!updated) {
      res.status(404).json({
        success: false,
        message: "Facteur environnemental introuvable.",
      });
      return;
    }

    res.json({
      success: true,
      message: "Facteur environnemental modifié avec succès.",
    });
  } catch (error) {
    console.error("Erreur modification facteur :", error);

    res.status(500).json({
      success: false,
      message: "Impossible de modifier le facteur environnemental.",
    });
  }
}

// DELETE : supprimer un facteur environnemental
export async function deleteFacteurController(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({
        success: false,
        message: "Identifiant facteur invalide.",
      });
      return;
    }

    const deleted = await deleteFacteur(id);

    if (!deleted) {
      res.status(404).json({
        success: false,
        message: "Facteur environnemental introuvable.",
      });
      return;
    }

    res.json({
      success: true,
      message: "Facteur environnemental supprimé avec succès.",
    });
  } catch (error) {
    console.error("Erreur suppression facteur :", error);

    res.status(500).json({
      success: false,
      message: "Impossible de supprimer le facteur environnemental. Vérifiez si des mesures lui sont associées.",
    });
  }
}
