
import { Router } from "express";
import { connexion } from "../controllers/auth.controller";

const router = Router();

router.post("/connexion", connexion);

export default router;

