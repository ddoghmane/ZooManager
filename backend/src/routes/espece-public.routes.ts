import { Router } from "express";

import {
  getEspecesPubliquesController,
  getEspecePubliqueParIdController,
} from "../controllers/espece-public.controller";

import { getAnimauxPublicsController } from "../controllers/animal-public.controller";

const router = Router();

router.get("/especes", getEspecesPubliquesController);

router.get("/especes/:id", getEspecePubliqueParIdController);

router.get("/animaux", getAnimauxPublicsController);

export default router;
