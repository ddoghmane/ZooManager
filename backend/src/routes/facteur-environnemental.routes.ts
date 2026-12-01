
import { Router } from "express";

import {
  getFacteurs,
  postFacteur,
  putFacteur,
  deleteFacteurController,
} from "../controllers/facteur-environnemental.controller";

import {
  authentifier,
  autoriserRoles,
} from "../middleware/auth.middleware";

const router = Router();

// Connexion obligatoire.
router.use(authentifier);

// Consultation autorisée aux administrateurs et soigneurs.
router.get("/", getFacteurs);

// Gestion réservée à l'administrateur.
router.post("/", autoriserRoles("admin"), postFacteur);
router.put("/:id", autoriserRoles("admin"), putFacteur);
router.delete("/:id", autoriserRoles("admin"), deleteFacteurController);

export default router;

