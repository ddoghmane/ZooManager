import { Request, Response } from "express";
import {
  getAllMesures,
  createMesure,
  updateMesure,
  deleteMesure,
} from "../services/mesure-environnementale.service";

function donneesValides(body: any): boolean {
  return (
    Number.isFinite(Number(body.valeur)) &&
    body.valeur !== "" &&
    typeof body.unite === "string" &&
    !!body.unite.trim() &&
    typeof body.date_heure === "string" &&
    !!body.date_heure.trim() &&
    Number.isInteger(Number(body.id_habitat)) &&
    Number(body.id_habitat) > 0 &&
    Number.isInteger(Number(body.id_facteur)) &&
    Number(body.id_facteur) > 0
  );
}

export async function getMesures(_req: Request, res: Response): Promise<void> {
  try {
    const mesures = await getAllMesures();
    res.status(200).json({
      success: true,
      data: mesures,
      count: mesures.length,
    });
  } catch (error) {
    console.error("Erreur GET mesures :", error);
    res.status(500).json({
      success: false,
      message: "Impossible de récupérer les mesures.",
    });
  }
}

export async function postMesure(req: Request, res: Response): Promise<void> {
  try {
    if (!donneesValides(req.body)) {
      res.status(400).json({
        success: false,
        message: "Valeur, unité, date, habitat et facteur sont obligatoires et doivent être valides.",
      });
      return;
    }

    const id = await createMesure({
      ...req.body,
      valeur: Number(req.body.valeur),
      id_habitat: Number(req.body.id_habitat),
      id_facteur: Number(req.body.id_facteur),
    });

    res.status(201).json({
      success: true,
      message: "Mesure environnementale créée avec succès.",
      id_mesure: id,
    });
  } catch (error) {
    console.error("Erreur POST mesure :", error);
    res.status(500).json({
      success: false,
      message: "Impossible de créer la mesure. Vérifiez les identifiants de l'habitat et du facteur.",
    });
  }
}

export async function putMesure(req: Request, res: Response): Promise<void> {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({
        success: false,
        message: "Identifiant de mesure invalide.",
      });
      return;
    }

    if (!donneesValides(req.body)) {
      res.status(400).json({
        success: false,
        message: "Les données de la mesure sont invalides.",
      });
      return;
    }

    const modifie = await updateMesure(id, {
      ...req.body,
      valeur: Number(req.body.valeur),
      id_habitat: Number(req.body.id_habitat),
      id_facteur: Number(req.body.id_facteur),
    });

    if (!modifie) {
      res.status(404).json({
        success: false,
        message: "Mesure introuvable.",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Mesure environnementale modifiée avec succès.",
    });
  } catch (error) {
    console.error("Erreur PUT mesure :", error);
    res.status(500).json({
      success: false,
      message: "Impossible de modifier la mesure.",
    });
  }
}

export async function deleteMesureController(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({
        success: false,
        message: "Identifiant de mesure invalide.",
      });
      return;
    }

    const supprime = await deleteMesure(id);

    if (!supprime) {
      res.status(404).json({
        success: false,
        message: "Mesure introuvable.",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Mesure environnementale supprimée avec succès.",
    });
  } catch (error) {
    console.error("Erreur DELETE mesure :", error);
    res.status(500).json({
      success: false,
      message: "Impossible de supprimer la mesure.",
    });
  }
}
