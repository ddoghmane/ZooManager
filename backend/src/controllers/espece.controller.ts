import type { Request, Response } from "express";
import {
  createEspece,
  deleteEspece,
  getAllEspeces,
  updateEspece,
  type NouvelleEspece,
} from "../services/espece.service";

export async function getEspeces(
  _req: Request,
  res: Response
): Promise<void> {
  try {
    const especes = await getAllEspeces();

    res.status(200).json({
      success: true,
      data: especes,
      count: especes.length,
    });
  } catch (error) {
    console.error("Erreur lors de la récupération des espèces :", error);

    res.status(500).json({
      success: false,
      message: "Impossible de récupérer les espèces.",
    });
  }
}

export async function postEspece(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const {
      nom_commun,
      nom_scientifique,
      famille,
      statut_conservation,
      description_espece,
    } = req.body as NouvelleEspece;

    if (
      typeof nom_commun !== "string" ||
      !nom_commun.trim() ||
      typeof nom_scientifique !== "string" ||
      !nom_scientifique.trim()
    ) {
      res.status(400).json({
        success: false,
        message: "Le nom commun et le nom scientifique sont obligatoires.",
      });
      return;
    }

    const id = await createEspece({
      nom_commun: nom_commun.trim(),
      nom_scientifique: nom_scientifique.trim(),
      famille,
      statut_conservation,
      description_espece,
    });

    res.status(201).json({
      success: true,
      message: "Espèce créée avec succès.",
      id,
    });
  } catch (error) {
    console.error("Erreur lors de la création de l'espèce :", error);

    res.status(500).json({
      success: false,
      message: "Impossible de créer l'espèce.",
    });
  }
}

export async function putEspece(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({
        success: false,
        message: "Identifiant invalide.",
      });
      return;
    }

    const {
      nom_commun,
      nom_scientifique,
      famille,
      statut_conservation,
      description_espece,
    } = req.body as NouvelleEspece;

    if (
      typeof nom_commun !== "string" ||
      !nom_commun.trim() ||
      typeof nom_scientifique !== "string" ||
      !nom_scientifique.trim()
    ) {
      res.status(400).json({
        success: false,
        message: "Le nom commun et le nom scientifique sont obligatoires.",
      });
      return;
    }

    const updated = await updateEspece(id, {
      nom_commun: nom_commun.trim(),
      nom_scientifique: nom_scientifique.trim(),
      famille,
      statut_conservation,
      description_espece,
    });

    if (!updated) {
      res.status(404).json({
        success: false,
        message: "Espèce introuvable.",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Espèce modifiée avec succès.",
    });
  } catch (error) {
    console.error("Erreur lors de la modification de l'espèce :", error);

    res.status(500).json({
      success: false,
      message: "Impossible de modifier l'espèce.",
    });
  }
}

export async function deleteEspeceController(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({
        success: false,
        message: "Identifiant invalide.",
      });
      return;
    }

    const deleted = await deleteEspece(id);

    if (!deleted) {
      res.status(404).json({
        success: false,
        message: "Espèce introuvable.",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Espèce supprimée avec succès.",
    });
  } catch (error) {
    console.error("Erreur lors de la suppression de l'espèce :", error);

    res.status(500).json({
      success: false,
      message: "Impossible de supprimer l'espèce. Vérifiez si des animaux sont associés.",
    });
  }
}
