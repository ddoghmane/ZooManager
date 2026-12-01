
import { Router } from "express";

import {
  getAffectations,
  postAffectation,
  putAffectation,
  deleteAffectationController,
} from "../controllers/affectation-habitat.controller";

import {
  authentifier,
  autoriserRoles,
} from "../middleware/auth.middleware";

const router = Router();

// Connexion obligatoire.
router.use(authentifier);

router.get("/", getAffectations);
router.post("/", postAffectation);
router.put("/:id", putAffectation);

// Suppression réservée à l'administrateur.
router.delete("/:id", autoriserRoles("admin"), deleteAffectationController);

export default router;

