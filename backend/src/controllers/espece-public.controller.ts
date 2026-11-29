import type { Request, Response } from "express";
import { getEspecesPubliques } from "../services/espece.service";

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
