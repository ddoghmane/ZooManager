import { Router } from "express";
import {
  getObservations,
  postObservation,
  putObservation,
  deleteObservationController,
} from "../controllers/observation-comportement.controller";

const router = Router();

router.get("/", getObservations);
router.post("/", postObservation);
router.put("/:id", putObservation);
router.delete("/:id", deleteObservationController);

export default router;
