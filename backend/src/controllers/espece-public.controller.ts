import type { Request, Response } from "express";

import {
  getEspecesPubliques,
  getEspecePubliqueParId,
} from "../services/espece.service";

export async function getEspecesPubliquesController(
  _req: Request,
  res: Response
): Promise<void> {
  try {
    const especes = await getEspecesPubliques();

    res.status(200).json({
      success: true,
      data: especes,
      count: especes.length,
    });
  } catch (error) {
    console.error(
      "Erreur lors de la récupération des fiches publiques :",
      error
    );

    res.status(500).json({
      success: false,
      message: "Impossible de récupérer les fiches pédagogiques.",
    });
  }
}

export async function getEspecePubliqueParIdController(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({
        success: false,
        message: "Identifiant d'espèce invalide.",
      });
      return;
    }

    const espece = await getEspecePubliqueParId(id);

    if (!espece) {
      res.status(404).json({
        success: false,
        message: "Cette fiche pédagogique n'est pas disponible.",
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: espece,
    });
  } catch (error) {
    console.error(
      "Erreur lors de la récupération de la fiche publique :",
      error
    );

    res.status(500).json({
      success: false,
      message: "Impossible de récupérer cette fiche pédagogique.",
    });
  }
}
