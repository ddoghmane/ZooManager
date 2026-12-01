
import type { Request, Response } from "express";

import {
  createAnimal,
  deleteAnimal,
  getAllAnimaux,
  updateAnimal,
  type NouvelAnimal,
} from "../services/animal.service";

// GET : récupérer tous les animaux

export async function getAnimaux(
  _req: Request,
  res: Response
): Promise<void> {
  try {
    const animaux = await getAllAnimaux();

    res.json({
      success: true,
      data: animaux,
      count: animaux.length,
    });
  } catch (error) {
    console.error("Erreur récupération animaux :", error);

    res.status(500).json({
      success: false,
      message: "Impossible de récupérer les animaux.",
    });
  }
}

// POST : créer un animal

export async function postAnimal(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const {
      nom,
      sexe,
      date_de_naissance,
      date_arrivee,
      origine,
      statut,
      description_individuelle,
      visible_visiteurs,
      id_espece,
    } = req.body;

    if (
      typeof nom !== "string" ||
      !nom.trim() ||
      typeof statut !== "string" ||
      !statut.trim() ||
      !Number.isInteger(Number(id_espece)) ||
      Number(id_espece) <= 0 ||
      (visible_visiteurs !== undefined &&
        visible_visiteurs !== 0 &&
        visible_visiteurs !== 1 &&
        visible_visiteurs !== false &&
        visible_visiteurs !== true)
    ) {
      res.status(400).json({
        success: false,
        message: "Informations de l'animal invalides.",
      });
      return;
    }

    const nouvelAnimal: NouvelAnimal = {
      nom: nom.trim(),
      sexe: sexe ?? null,
      date_de_naissance: date_de_naissance ?? null,
      date_arrivee: date_arrivee ?? null,
      origine: origine ?? null,
      statut: statut.trim(),
      description_individuelle: description_individuelle ?? null,
      visible_visiteurs: visible_visiteurs === true || visible_visiteurs === 1 ? 1 : 0,
      id_espece: Number(id_espece),
    };

    const id = await createAnimal(nouvelAnimal);

    res.status(201).json({
      success: true,
      message: "Animal créé avec succès.",
      id_animal: id,
    });
  } catch (error) {
    console.error("Erreur création animal :", error);

    res.status(500).json({
      success: false,
      message: "Impossible de créer l'animal.",
    });
  }
}

// PUT : modifier un animal

export async function putAnimal(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({
        success: false,
        message: "Identifiant animal invalide.",
      });
      return;
    }

    const {
      nom,
      sexe,
      date_de_naissance,
      date_arrivee,
      origine,
      statut,
      description_individuelle,
      visible_visiteurs,
      id_espece,
    } = req.body;

    if (
      typeof nom !== "string" ||
      !nom.trim() ||
      typeof statut !== "string" ||
      !statut.trim() ||
      !Number.isInteger(Number(id_espece)) ||
      Number(id_espece) <= 0 ||
      (visible_visiteurs !== undefined &&
        visible_visiteurs !== 0 &&
        visible_visiteurs !== 1 &&
        visible_visiteurs !== false &&
        visible_visiteurs !== true)
    ) {
      res.status(400).json({
        success: false,
        message: "Informations de l'animal invalides.",
      });
      return;
    }

    const animal: NouvelAnimal = {
      nom: nom.trim(),
      sexe: sexe ?? null,
      date_de_naissance: date_de_naissance ?? null,
      date_arrivee: date_arrivee ?? null,
      origine: origine ?? null,
      statut: statut.trim(),
      description_individuelle: description_individuelle ?? null,
      visible_visiteurs: visible_visiteurs === true || visible_visiteurs === 1 ? 1 : 0,
      id_espece: Number(id_espece),
    };

    const updated = await updateAnimal(id, animal);

    if (!updated) {
      res.status(404).json({
        success: false,
        message: "Animal introuvable.",
      });
      return;
    }

    res.json({
      success: true,
      message: "Animal modifié avec succès.",
    });
  } catch (error) {
    console.error("Erreur modification animal :", error);

    res.status(500).json({
      success: false,
      message: "Impossible de modifier l'animal.",
    });
  }
}

// DELETE : supprimer un animal

export async function deleteAnimalController(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({
        success: false,
        message: "Identifiant animal invalide.",
      });
      return;
    }

    const deleted = await deleteAnimal(id);

    if (!deleted) {
      res.status(404).json({
        success: false,
        message: "Animal introuvable.",
      });
      return;
    }

    res.json({
      success: true,
      message: "Animal supprimé avec succès.",
    });
  } catch (error) {
    console.error("Erreur suppression animal :", error);

    res.status(500).json({
      success: false,
      message: "Impossible de supprimer l'animal.",
    });
  }
}

