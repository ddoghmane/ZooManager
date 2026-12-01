
import { Router } from "express";

import {
  getEspeces,
  postEspece,
  putEspece,
  deleteEspeceController,
} from "../controllers/espece.controller";

import {
  authentifier,
  autoriserRoles,
} from "../middleware/auth.middleware";

const router = Router();

// Connexion obligatoire.
router.use(authentifier);

// Consultation autorisée aux deux rôles.
router.get("/", getEspeces);

// Gestion réservée à l'administrateur.
router.post("/", autoriserRoles("admin"), postEspece);
router.put("/:id", autoriserRoles("admin"), putEspece);
router.delete("/:id", autoriserRoles("admin"), deleteEspeceController);

export default router;

