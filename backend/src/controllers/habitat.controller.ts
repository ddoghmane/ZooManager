import { Request, Response } from "express";
import {
  getAllHabitats,
  createHabitat,
  updateHabitat,
  deleteHabitat,
} from "../services/habitat.service";

// GET : récupérer tous les habitats
export async function getHabitats(
  _req: Request,
  res: Response
): Promise<void> {
  try {
    const habitats = await getAllHabitats();

    res.status(200).json({
      success: true,
      data: habitats,
      count: habitats.length,
    });
  } catch (error) {
    console.error("Erreur GET habitats :", error);
    res.status(500).json({
      success: false,
      message: "Impossible de récupérer les habitats.",
    });
  }
}

// POST : créer un habitat
export async function postHabitat(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const { nom_habitat, statut_habitat, superficie_m2 } = req.body;

    if (
      typeof nom_habitat !== "string" ||
      !nom_habitat.trim() ||
      typeof statut_habitat !== "string" ||
      !statut_habitat.trim()
    ) {
      res.status(400).json({
        success: false,
        message: "Le nom et le statut de l'habitat sont obligatoires.",
      });
      return;
    }

    if (
      superficie_m2 !== undefined &&
      superficie_m2 !== null &&
      (!Number.isFinite(Number(superficie_m2)) || Number(superficie_m2) < 0)
    ) {
      res.status(400).json({
        success: false,
        message: "La superficie doit être un nombre positif ou nul.",
      });
      return;
    }

    const id = await createHabitat({
      ...req.body,
      nom_habitat: nom_habitat.trim(),
      statut_habitat: statut_habitat.trim(),
      superficie_m2:
        superficie_m2 === undefined || superficie_m2 === null
          ? null
          : Number(superficie_m2),
    });

    res.status(201).json({
      success: true,
      message: "Habitat créé avec succès.",
      id_habitat: id,
    });
  } catch (error) {
    console.error("Erreur POST habitat :", error);
    res.status(500).json({
      success: false,
      message: "Impossible de créer l'habitat.",
    });
  }
}

// PUT : modifier un habitat
export async function putHabitat(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({
        success: false,
        message: "Identifiant de l'habitat invalide.",
      });
      return;
    }

    const { nom_habitat, statut_habitat, superficie_m2 } = req.body;

    if (
      typeof nom_habitat !== "string" ||
      !nom_habitat.trim() ||
      typeof statut_habitat !== "string" ||
      !statut_habitat.trim()
    ) {
      res.status(400).json({
        success: false,
        message: "Le nom et le statut de l'habitat sont obligatoires.",
      });
      return;
    }

    if (
      superficie_m2 !== undefined &&
      superficie_m2 !== null &&
      (!Number.isFinite(Number(superficie_m2)) || Number(superficie_m2) < 0)
    ) {
      res.status(400).json({
        success: false,
        message: "La superficie doit être un nombre positif ou nul.",
      });
      return;
    }

    const modifie = await updateHabitat(id, {
      ...req.body,
      nom_habitat: nom_habitat.trim(),
      statut_habitat: statut_habitat.trim(),
      superficie_m2:
        superficie_m2 === undefined || superficie_m2 === null
          ? null
          : Number(superficie_m2),
    });

    if (!modifie) {
      res.status(404).json({
        success: false,
        message: "Habitat introuvable.",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Habitat modifié avec succès.",
    });
  } catch (error) {
    console.error("Erreur PUT habitat :", error);
    res.status(500).json({
      success: false,
      message: "Impossible de modifier l'habitat.",
    });
  }
}

// DELETE : supprimer un habitat
export async function deleteHabitatController(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({
        success: false,
        message: "Identifiant de l'habitat invalide.",
      });
      return;
    }

    const supprime = await deleteHabitat(id);

    if (!supprime) {
      res.status(404).json({
        success: false,
        message: "Habitat introuvable.",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Habitat supprimé avec succès.",
    });
  } catch (error) {
    console.error("Erreur DELETE habitat :", error);
    res.status(500).json({
      success: false,
      message: "Impossible de supprimer l'habitat. Vérifiez si des animaux y sont affectés.",
    });
  }
}
