import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    specialization: {
      type: String,
      required: true,
    },

    degree: {
      type: String,
    },

    experience: {
      type: String,
    },

    fees: {
      type: Number,
    },

    address: {
      type: String,
    },

    about: {
      type: String,
    },

    timings: {
      type: [String], // multiple slots like 10:00 AM
    },

    image: {
      type: String, // optional (for future)
    },

    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Doctor", doctorSchema);
