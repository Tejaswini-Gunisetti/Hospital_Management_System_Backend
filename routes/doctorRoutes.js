// Doctor routes
import express from "express";
import {
  getDoctorProfile,
  updateDoctorProfile,
  getDoctorAppointments,
  updateAppointmentStatus,
} from "../controllers/doctorController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

// get own profile
router.get("/profile", authMiddleware, authorizeRoles("doctor"), getDoctorProfile);
router.put("/profile", authMiddleware, authorizeRoles("doctor"), updateDoctorProfile);

// get doctor appointments
router.get("/appointments", authMiddleware, authorizeRoles("doctor"), getDoctorAppointments);

// update status
router.post("/update-status", authMiddleware, authorizeRoles("doctor"), updateAppointmentStatus);

export default router;
