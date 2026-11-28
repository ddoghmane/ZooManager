import { Router } from "express";
import {
  getAffectations,
  postAffectation,
  putAffectation,
  deleteAffectationController,
} from "../controllers/affectation-habitat.controller";

const router = Router();

router.get("/", getAffectations);
router.post("/", postAffectation);
router.put("/:id", putAffectation);
router.delete("/:id", deleteAffectationController);

export default router;
