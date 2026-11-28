import { Router } from "express";
import {
  getAnimaux,
  postAnimal,
  putAnimal,
  deleteAnimalController,
} from "../controllers/animal.controller";

const router = Router();

router.get("/", getAnimaux);
router.post("/", postAnimal);
router.put("/:id", putAnimal);
router.delete("/:id", deleteAnimalController);

export default router;
