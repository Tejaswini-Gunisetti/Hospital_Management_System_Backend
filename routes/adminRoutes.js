import express from "express";
import {
  getDashboardStats,
  addDoctor,
  getAllDoctors,
  getAllAppointments,
  updateDoctor,
  deleteDoctor,
} from "../controllers/adminController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/dashboard", authMiddleware, authorizeRoles("admin"), getDashboardStats);
router.post("/add-doctor", authMiddleware, authorizeRoles("admin"), addDoctor);
router.get("/doctors", authMiddleware, authorizeRoles("admin"), getAllDoctors);
router.put("/doctors/:id", authMiddleware, authorizeRoles("admin"), updateDoctor);
router.delete("/doctors/:id", authMiddleware, authorizeRoles("admin"), deleteDoctor);
router.get("/appointments", authMiddleware, authorizeRoles("admin"), getAllAppointments);

export default router;
