
import { Router } from "express";

import { getEspecesPubliquesController } from "../controllers/espece-public.controller";
import { getAnimauxPublicsController } from "../controllers/animal-public.controller";

const router = Router();

router.get("/especes", getEspecesPubliquesController);
router.get("/animaux", getAnimauxPublicsController);

export default router;

