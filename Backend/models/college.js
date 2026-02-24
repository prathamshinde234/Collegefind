import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
  name: String,
  duration: String,
  fees: Number,
  seats: Number,
});

const placementSchema = new mongoose.Schema({
  year: Number,
  avgPackage: Number,
  highestPackage: Number,
  placementRate: Number,
  topRecruiters: [String],
});

const collegeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    location: { type: String, required: true },
    state: { type: String, required: true },
    type: { type: String, enum: ["Government", "Private", "Deemed"], required: true },
    category: {
      type: String,
      enum: ["Engineering", "Medical", "Arts", "Commerce", "Science", "Management", "Law", "Other"],
      required: true,
    },
    eligibleFor: {
      type: [String],
      enum: ["10th", "12th", "degree"],
      required: true,
    },
    minPercentage: { type: Number, required: true },
    description: { type: String },
    established: { type: Number },
    rating: { type: Number, default: 0 },
    totalReviews: { type: Number, default: 0 },
    fees: { type: Number },
    images: [String],
    campusImages: [String],
    courses: [courseSchema],
    placements: [placementSchema],
    facilities: [String],
    accreditation: [String],
    website: String,
    phone: String,
    email: String,
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const College = mongoose.model("College", collegeSchema);
export default College;