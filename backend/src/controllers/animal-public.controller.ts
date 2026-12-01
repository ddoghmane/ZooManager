
import type { Request, Response } from "express";
import { getAnimauxPublics } from "../services/animal-public.service";

export async function getAnimauxPublicsController(
  _req: Request,
  res: Response
): Promise<void> {
  try {
    const animaux = await getAnimauxPublics();

    res.status(200).json({
      success: true,
      data: animaux,
      count: animaux.length,
    });
  } catch (error) {
    console.error(
      "Erreur lors de la récupération des animaux publics :",
      error
    );

    res.status(500).json({
      success: false,
      message: "Impossible de récupérer les animaux visibles aux visiteurs.",
    });
  }
}

