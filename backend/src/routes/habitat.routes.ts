import { Router } from "express";
import {
  getHabitats,
  postHabitat,
  putHabitat,
  deleteHabitatController,
} from "../controllers/habitat.controller";

const router = Router();

router.get("/", getHabitats);
router.post("/", postHabitat);
router.put("/:id", putHabitat);
router.delete("/:id", deleteHabitatController);

export default router;
