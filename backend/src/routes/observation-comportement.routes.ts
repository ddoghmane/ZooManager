
import { Router } from "express";

import {
  getObservations,
  postObservation,
  putObservation,
  deleteObservationController,
} from "../controllers/observation-comportement.controller";

import {
  authentifier,
  autoriserRoles,
} from "../middleware/auth.middleware";

const router = Router();

// Connexion obligatoire.
router.use(authentifier);

router.get("/", getObservations);
router.post("/", postObservation);
router.put("/:id", putObservation);

// Suppression réservée à l'administrateur.
router.delete("/:id", autoriserRoles("admin"), deleteObservationController);

export default router;

