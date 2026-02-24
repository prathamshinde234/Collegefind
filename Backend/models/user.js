import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["student", "admin"], default: "student" },
    educationLevel: {
      type: String,
      enum: ["10th", "12th", "degree"],
    },
    percentage: { type: Number },
    phone: { type: String },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);
export default User;