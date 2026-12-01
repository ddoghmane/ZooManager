
import { Router } from "express";

import {
  getHabitats,
  postHabitat,
  putHabitat,
  deleteHabitatController,
} from "../controllers/habitat.controller";

import {
  authentifier,
  autoriserRoles,
} from "../middleware/auth.middleware";

const router = Router();

// Connexion obligatoire.
router.use(authentifier);

router.get("/", getHabitats);
router.post("/", postHabitat);
router.put("/:id", putHabitat);

// Suppression réservée à l'administrateur.
router.delete("/:id", autoriserRoles("admin"), deleteHabitatController);

export default router;

