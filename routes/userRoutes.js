import express from "express";
import {
  getDoctors,
  bookAppointment,
  getUserAppointments,
  cancelUserAppointment,
  getUserProfile,
  updateUserProfile,
} from "../controllers/userController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

// public doctors list (for home/all-doctors pages)
router.get("/public-doctors", getDoctors);

// authenticated doctors list (role-gated)
router.get("/doctors", authMiddleware, authorizeRoles("user"), getDoctors);

// book appointment
router.post("/book", authMiddleware, authorizeRoles("user"), bookAppointment);

// get user appointments
router.get("/appointments", authMiddleware, authorizeRoles("user"), getUserAppointments);

// cancel appointment
router.post("/cancel", authMiddleware, authorizeRoles("user"), cancelUserAppointment);

// user profile
router.get("/profile", authMiddleware, authorizeRoles("user"), getUserProfile);
router.put("/profile", authMiddleware, authorizeRoles("user"), updateUserProfile);

export default router;
