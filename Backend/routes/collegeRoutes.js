import express from "express";
import {
  getColleges, getCollegeById, createCollege,
  updateCollege, deleteCollege, getFeaturedColleges, matchColleges
} from "../Controllers/collegeController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getColleges);
router.get("/featured", getFeaturedColleges);
router.post("/match", matchColleges);
router.get("/:id", getCollegeById);
router.post("/", protect, adminOnly, createCollege);
router.put("/:id", protect, adminOnly, updateCollege);
router.delete("/:id", protect, adminOnly, deleteCollege);

export default router;