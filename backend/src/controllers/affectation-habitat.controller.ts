import { Request, Response } from "express";
import {
  getAllAffectations,
  createAffectation,
  updateAffectation,
  deleteAffectation,
} from "../services/affectation-habitat.service";

function donneesValides(body: any): boolean {
  return (
    typeof body.date_debut === "string" &&
    !!body.date_debut.trim() &&
    Number.isInteger(Number(body.id_animal)) &&
    Number(body.id_animal) > 0 &&
    Number.isInteger(Number(body.id_habitat)) &&
    Number(body.id_habitat) > 0 &&
    (body.date_fin === undefined ||
      body.date_fin === null ||
      (typeof body.date_fin === "string" && !!body.date_fin.trim()))
  );
}

export async function getAffectations(
  _req: Request,
  res: Response
): Promise<void> {
  try {
    const affectations = await getAllAffectations();

    res.status(200).json({
      success: true,
      data: affectations,
      count: affectations.length,
    });
  } catch (error) {
    console.error("Erreur GET affectations :", error);
    res.status(500).json({
      success: false,
      message: "Impossible de récupérer les affectations.",
    });
  }
}

export async function postAffectation(
  req: Request,
  res: Response
): Promise<void> {
  try {
    if (!donneesValides(req.body)) {
      res.status(400).json({
        success: false,
        message: "Date de début, animal et habitat sont obligatoires et doivent être valides.",
      });
      return;
    }

    const id = await createAffectation({
      ...req.body,
      id_animal: Number(req.body.id_animal),
      id_habitat: Number(req.body.id_habitat),
    });

    res.status(201).json({
      success: true,
      message: "Affectation d'habitat créée avec succès.",
      id_affectation: id,
    });
  } catch (error) {
    console.error("Erreur POST affectation :", error);
    res.status(500).json({
      success: false,
      message: "Impossible de créer l'affectation. Vérifiez les identifiants de l'animal et de l'habitat.",
    });
  }
}

export async function putAffectation(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({
        success: false,
        message: "Identifiant d'affectation invalide.",
      });
      return;
    }

    if (!donneesValides(req.body)) {
      res.status(400).json({
        success: false,
        message: "Les données de l'affectation sont invalides.",
      });
      return;
    }

    const modifie = await updateAffectation(id, {
      ...req.body,
      id_animal: Number(req.body.id_animal),
      id_habitat: Number(req.body.id_habitat),
    });

    if (!modifie) {
      res.status(404).json({
        success: false,
        message: "Affectation introuvable.",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Affectation d'habitat modifiée avec succès.",
    });
  } catch (error) {
    console.error("Erreur PUT affectation :", error);
    res.status(500).json({
      success: false,
      message: "Impossible de modifier l'affectation.",
    });
  }
}

export async function deleteAffectationController(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({
        success: false,
        message: "Identifiant d'affectation invalide.",
      });
      return;
    }

    const supprime = await deleteAffectation(id);

    if (!supprime) {
      res.status(404).json({
        success: false,
        message: "Affectation introuvable.",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Affectation d'habitat supprimée avec succès.",
    });
  } catch (error) {
    console.error("Erreur DELETE affectation :", error);
    res.status(500).json({
      success: false,
      message: "Impossible de supprimer l'affectation.",
    });
  }
}
