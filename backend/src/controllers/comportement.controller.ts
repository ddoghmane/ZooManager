import { Request, Response } from "express";
import {
  getAllComportements,
  createComportement,
  updateComportement,
  deleteComportement,
} from "../services/comportement.service";

// GET : récupérer tous les comportements
export async function getComportements(
  _req: Request,
  res: Response
): Promise<void> {
  try {
    const comportements = await getAllComportements();

    res.status(200).json({
      success: true,
      data: comportements,
      count: comportements.length,
    });
  } catch (error) {
    console.error("Erreur GET comportements :", error);
    res.status(500).json({
      success: false,
      message: "Impossible de récupérer les comportements.",
    });
  }
}

// POST : créer un comportement
export async function postComportement(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const { libelle_comportement } = req.body;

    if (
      typeof libelle_comportement !== "string" ||
      !libelle_comportement.trim()
    ) {
      res.status(400).json({
        success: false,
        message: "Le libellé du comportement est obligatoire.",
      });
      return;
    }

    const id = await createComportement({
      ...req.body,
      libelle_comportement: libelle_comportement.trim(),
    });

    res.status(201).json({
      success: true,
      message: "Comportement créé avec succès.",
      id_comportement: id,
    });
  } catch (error) {
    console.error("Erreur POST comportement :", error);
    res.status(500).json({
      success: false,
      message: "Impossible de créer le comportement.",
    });
  }
}

// PUT : modifier un comportement
export async function putComportement(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({
        success: false,
        message: "Identifiant du comportement invalide.",
      });
      return;
    }

    const { libelle_comportement } = req.body;

    if (
      typeof libelle_comportement !== "string" ||
      !libelle_comportement.trim()
    ) {
      res.status(400).json({
        success: false,
        message: "Le libellé du comportement est obligatoire.",
      });
      return;
    }

    const modifie = await updateComportement(id, {
      ...req.body,
      libelle_comportement: libelle_comportement.trim(),
    });

    if (!modifie) {
      res.status(404).json({
        success: false,
        message: "Comportement introuvable.",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Comportement modifié avec succès.",
    });
  } catch (error) {
    console.error("Erreur PUT comportement :", error);
    res.status(500).json({
      success: false,
      message: "Impossible de modifier le comportement.",
    });
  }
}

// DELETE : supprimer un comportement
export async function deleteComportementController(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({
        success: false,
        message: "Identifiant du comportement invalide.",
      });
      return;
    }

    const supprime = await deleteComportement(id);

    if (!supprime) {
      res.status(404).json({
        success: false,
        message: "Comportement introuvable.",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Comportement supprimé avec succès.",
    });
  } catch (error) {
    console.error("Erreur DELETE comportement :", error);
    res.status(500).json({
      success: false,
      message: "Impossible de supprimer le comportement. Vérifiez si des observations lui sont associées.",
    });
  }
}
