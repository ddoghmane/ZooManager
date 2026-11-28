import { Router } from "express";
import {
  getEspeces,
  postEspece,
  putEspece,
  deleteEspeceController,
} from "../controllers/espece.controller";

const router = Router();

router.get("/", getEspeces);
router.post("/", postEspece);
router.put("/:id", putEspece);
router.delete("/:id", deleteEspeceController);

export default router;
