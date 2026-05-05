import { Router } from "express";
import {
  getSamples,
  getSampleById,
  createSample,
  updateSample,
  deleteSample,
} from "../controllers/sampleController.js";

const router = Router();

router.get("/", getSamples);
router.get("/:id", getSampleById);
router.post("/", createSample);
router.put("/:id", updateSample);
router.delete("/:id", deleteSample);

export default router;
