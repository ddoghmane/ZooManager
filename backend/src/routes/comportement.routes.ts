
import { Router } from "express";

import {
  getComportements,
  postComportement,
  putComportement,
  deleteComportementController,
} from "../controllers/comportement.controller";

import {
  authentifier,
  autoriserRoles,
} from "../middleware/auth.middleware";

const router = Router();

// Connexion obligatoire.
router.use(authentifier);

router.get("/", getComportements);
router.post("/", postComportement);
router.put("/:id", putComportement);

// Suppression réservée à l'administrateur.
router.delete("/:id", autoriserRoles("admin"), deleteComportementController);

export default router;

