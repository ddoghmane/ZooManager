import { Router } from "express";
import {
  getMesures,
  postMesure,
  putMesure,
  deleteMesureController,
} from "../controllers/mesure-environnementale.controller";

const router = Router();

router.get("/", getMesures);
router.post("/", postMesure);
router.put("/:id", putMesure);
router.delete("/:id", deleteMesureController);

export default router;
