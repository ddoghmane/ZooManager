import { Router } from "express";
import {
  getComportements,
  postComportement,
  putComportement,
  deleteComportementController,
} from "../controllers/comportement.controller";

const router = Router();

router.get("/", getComportements);
router.post("/", postComportement);
router.put("/:id", putComportement);
router.delete("/:id", deleteComportementController);

export default router;
