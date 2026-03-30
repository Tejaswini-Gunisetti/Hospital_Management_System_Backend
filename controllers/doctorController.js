import Appointment from "../models/Appointment.js";
import Doctor from "../models/Doctor.js";
import User from "../models/User.js";

// Get Logged-in Doctor Profile
export const getDoctorProfile = async (req, res) => {
  try {
    const doctor = await Doctor.findOne({ userId: req.user._id }).populate("userId", "name email phone");

    if (!doctor) {
      return res.status(404).json({ message: "Doctor profile not found" });
    }

    res.json(doctor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Logged-in Doctor Profile
export const updateDoctorProfile = async (req, res) => {
  try {
    const doctor = await Doctor.findOne({ userId: req.user._id });

    if (!doctor) {
      return res.status(404).json({ message: "Doctor profile not found" });
    }

    const { name, phone, specialization, degree, experience, fees, address, about, timings, image } = req.body;

    const userUpdates = {};
    if (typeof name === "string" && name.trim()) {
      userUpdates.name = name.trim();
    }
    if (typeof phone === "string") {
      userUpdates.phone = phone.trim();
    }

    if (Object.keys(userUpdates).length > 0) {
      await User.findByIdAndUpdate(req.user._id, userUpdates);
    }

    if (typeof specialization === "string" && specialization.trim()) {
      doctor.specialization = specialization.trim();
    }

    if (typeof name === "string" && name.trim()) {
      doctor.name = name.trim();
    }

    if (typeof degree === "string") {
      doctor.degree = degree.trim();
    }

    if (typeof experience === "string") {
      doctor.experience = experience.trim();
    }

    if (fees !== undefined) {
      const parsedFees = Number(fees);
      if (!Number.isNaN(parsedFees)) {
        doctor.fees = parsedFees;
      }
    }

    if (typeof address === "string") {
      doctor.address = address.trim();
    }

    if (typeof about === "string") {
      doctor.about = about.trim();
    }

    if (Array.isArray(timings)) {
      doctor.timings = timings;
    }

    if (typeof image === "string") {
      doctor.image = image.trim();
    }

    await doctor.save();

    const updatedDoctor = await Doctor.findById(doctor._id).populate("userId", "name email phone");

    res.json({
      message: "Profile updated successfully",
      doctor: updatedDoctor,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Doctor Appointments
export const getDoctorAppointments = async (req, res) => {
  try {
    // find doctor profile using logged-in user
    const doctor = await Doctor.findOne({ userId: req.user._id });
    if (!doctor) {
      return res.status(404).json({ message: "Doctor profile not found" });
    }

    const appointments = await Appointment.find({ doctorId: doctor._id })
      .populate("userId", "name email")
      .populate("doctorId", "name fees specialization");

    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Appointment Status
export const updateAppointmentStatus = async (req, res) => {
  try {
    const { appointmentId, status } = req.body;

    const appointment = await Appointment.findById(appointmentId);

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    appointment.status = status;
    await appointment.save();

    res.json({ message: "Status updated", appointment });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
