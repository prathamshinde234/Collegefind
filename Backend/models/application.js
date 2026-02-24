import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema(
  {
    // Student info (for both logged in and guest)
    studentName: { type: String, required: true },
    studentEmail: { type: String, required: true },
    studentPhone: { type: String, required: true },
    educationLevel: { type: String, enum: ["10th", "12th", "degree"], required: true },
    percentage: { type: Number, required: true },
    passingYear: { type: Number, required: true },
    board: { type: String }, // for 10th/12th
    university: { type: String }, // for degree
    stream: { type: String },
    address: { type: String },

    // References
    college: { type: mongoose.Schema.Types.ObjectId, ref: "College", required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // null if guest

    // Course applied for
    courseApplied: { type: String, required: true },

    // Status
    status: {
      type: String,
      enum: ["pending", "under_review", "accepted", "rejected", "waitlisted"],
      default: "pending",
    },
    adminNote: { type: String },
    isGuest: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const Application = mongoose.model("Application", applicationSchema);
export default Application;