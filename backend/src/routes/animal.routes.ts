
import { Router } from "express";

import {
  getAnimaux,
  postAnimal,
  putAnimal,
  deleteAnimalController,
} from "../controllers/animal.controller";

import {
  authentifier,
  autoriserRoles,
} from "../middleware/auth.middleware";

const router = Router();

// Connexion obligatoire pour toutes les opérations.
router.use(authentifier);

router.get("/", getAnimaux);
router.post("/", postAnimal);
router.put("/:id", putAnimal);

// Suppression réservée à l'administrateur.
router.delete("/:id", autoriserRoles("admin"), deleteAnimalController);

export default router;

