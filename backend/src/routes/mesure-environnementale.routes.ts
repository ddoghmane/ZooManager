
import { Router } from "express";

import {
  getMesures,
  postMesure,
  putMesure,
  deleteMesureController,
} from "../controllers/mesure-environnementale.controller";

import {
  authentifier,
  autoriserRoles,
} from "../middleware/auth.middleware";

const router = Router();

// Connexion obligatoire.
router.use(authentifier);

router.get("/", getMesures);
router.post("/", postMesure);
router.put("/:id", putMesure);

// Suppression réservée à l'administrateur.
router.delete("/:id", autoriserRoles("admin"), deleteMesureController);

export default router;

