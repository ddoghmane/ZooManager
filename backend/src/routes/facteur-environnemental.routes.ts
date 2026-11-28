import { Router } from "express";
import {
  getFacteurs,
  postFacteur,
  putFacteur,
  deleteFacteurController,
} from "../controllers/facteur-environnemental.controller";

const router = Router();

router.get("/", getFacteurs);
router.post("/", postFacteur);
router.put("/:id", putFacteur);
router.delete("/:id", deleteFacteurController);

export default router;
