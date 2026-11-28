import { Request, Response } from "express";
import {
  getAllObservations,
  createObservation,
  updateObservation,
  deleteObservation,
} from "../services/observation-comportement.service";

// GET : récupérer toutes les observations
export async function getObservations(
  _req: Request,
  res: Response
): Promise<void> {
  try {
    const observations = await getAllObservations();

    res.status(200).json({
      success: true,
      data: observations,
      count: observations.length,
    });
  } catch (error) {
    console.error("Erreur GET observations :", error);
    res.status(500).json({
      success: false,
      message: "Impossible de récupérer les observations.",
    });
  }
}

// POST : créer une observation
export async function postObservation(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const { id_animal, id_comportement } = req.body;

    if (
      !Number.isInteger(Number(id_animal)) ||
      Number(id_animal) <= 0 ||
      !Number.isInteger(Number(id_comportement)) ||
      Number(id_comportement) <= 0
    ) {
      res.status(400).json({
        success: false,
        message: "Les identifiants de l'animal et du comportement sont obligatoires et doivent être valides.",
      });
      return;
    }

    const id = await createObservation({
      ...req.body,
      id_animal: Number(id_animal),
      id_comportement: Number(id_comportement),
    });

    res.status(201).json({
      success: true,
      message: "Observation créée avec succès.",
      id_observation: id,
    });
  } catch (error) {
    console.error("Erreur POST observation :", error);
    res.status(500).json({
      success: false,
      message: "Impossible de créer l'observation. Vérifiez que l'animal et le comportement existent.",
    });
  }
}

// PUT : modifier une observation
export async function putObservation(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({
        success: false,
        message: "Identifiant de l'observation invalide.",
      });
      return;
    }

    const { id_animal, id_comportement } = req.body;

    if (
      !Number.isInteger(Number(id_animal)) ||
      Number(id_animal) <= 0 ||
      !Number.isInteger(Number(id_comportement)) ||
      Number(id_comportement) <= 0
    ) {
      res.status(400).json({
        success: false,
        message: "Les identifiants de l'animal et du comportement sont obligatoires et doivent être valides.",
      });
      return;
    }

    const modifiee = await updateObservation(id, {
      ...req.body,
      id_animal: Number(id_animal),
      id_comportement: Number(id_comportement),
    });

    if (!modifiee) {
      res.status(404).json({
        success: false,
        message: "Observation introuvable.",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Observation modifiée avec succès.",
    });
  } catch (error) {
    console.error("Erreur PUT observation :", error);
    res.status(500).json({
      success: false,
      message: "Impossible de modifier l'observation. Vérifiez que l'animal et le comportement existent.",
    });
  }
}

// DELETE : supprimer une observation
export async function deleteObservationController(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({
        success: false,
        message: "Identifiant de l'observation invalide.",
      });
      return;
    }

    const supprimee = await deleteObservation(id);

    if (!supprimee) {
      res.status(404).json({
        success: false,
        message: "Observation introuvable.",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Observation supprimée avec succès.",
    });
  } catch (error) {
    console.error("Erreur DELETE observation :", error);
    res.status(500).json({
      success: false,
      message: "Impossible de supprimer l'observation.",
    });
  }
}
