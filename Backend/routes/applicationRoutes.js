import express from "express";
import {
  createApplication, getMyApplications, trackApplication,
  getAllApplications, updateApplicationStatus
} from "../Controllers/applicationController.js";
import { protect, adminOnly, optionalAuth } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", optionalAuth, createApplication);
router.get("/my", protect, getMyApplications);
router.get("/track", trackApplication);
router.get("/", protect, adminOnly, getAllApplications);
router.put("/:id/status", protect, adminOnly, updateApplicationStatus);

export default router;