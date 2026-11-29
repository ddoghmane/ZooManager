import { Router } from "express";
import { getEspecesPubliquesController } from "../controllers/espece-public.controller";

const router = Router();

router.get("/especes", getEspecesPubliquesController);

export default router;
