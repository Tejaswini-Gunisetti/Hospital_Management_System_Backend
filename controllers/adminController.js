import User from "../models/User.js";
import Doctor from "../models/Doctor.js";
import Appointment from "../models/Appointment.js";
import bcrypt from "bcryptjs";

//Dashboard
export const getDashboardStats = async (req, res) => {
  try {
    const users = await User.countDocuments({ role: "user" });
    const doctors = await Doctor.countDocuments({ isDeleted: { $ne: true } });
    const appointments = await Appointment.countDocuments();

    res.json({ users, doctors, appointments });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add Doctor
export const addDoctor = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      phone,
      specialization,
      degree,
      experience,
      fees,
      address,
      about,
      timings,
      image,
    } = req.body;

    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(400).json({ message: "Doctor already exists" });
    }

    const doctorEmailExists = await Doctor.findOne({ email });
    if (doctorEmailExists) {
      return res.status(400).json({ message: "Doctor profile already exists for this email" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      phone,
      password: hashedPassword,
      role: "doctor",
    });

    const doctor = await Doctor.create({
      name,
      email,
      userId: user._id,
      specialization,
      degree,
      experience,
      fees,
      address,
      about,
      timings,
      image,
    });

    res.status(201).json({ message: "Doctor added successfully", doctor });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//Get Doctors
export const getAllDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find({ isDeleted: { $ne: true } }).populate("userId", "name email phone");
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Doctor
export const updateDoctor = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, specialization, experience, fees, image } = req.body;

    const doctor = await Doctor.findById(id);
    if (!doctor || doctor.isDeleted) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    const updatedDoctor = await Doctor.findByIdAndUpdate(
      id,
      {
        name: name || doctor.name,
        specialization: specialization || doctor.specialization,
        experience: experience || doctor.experience,
        fees: fees !== undefined ? Number(fees) : doctor.fees,
        image: image !== undefined ? image : doctor.image,
      },
      { new: true, runValidators: false }
    );

    // Also update the User document since the UI grabs the name from the populated User object
    if (name && doctor.userId) {
      await User.findByIdAndUpdate(
        doctor.userId,
        { name },
        { runValidators: false }
      );
    }

    res.json({ message: "Doctor updated successfully", doctor: updatedDoctor });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete Doctor
export const deleteDoctor = async (req, res) => {
  try {
    const { id } = req.params;

    const doctor = await Doctor.findById(id);
    if (!doctor || doctor.isDeleted) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    await Doctor.findByIdAndUpdate(
      id,
      { isDeleted: true },
      { new: true, runValidators: false }
    );

    res.json({ message: "Doctor deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//Get Appointments
export const getAllAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate("userId", "name email")
      .populate({
        path: "doctorId",
        populate: {
          path: "userId",
          select: "name",
        },
      });

    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
