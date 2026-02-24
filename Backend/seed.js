import mongoose from "mongoose";
import dotenv from "dotenv";
import College from "./models/college.js";

dotenv.config();
await mongoose.connect(process.env.MONGO_URI);

const colleges = [
  {
    name: "IIT Bombay", location: "Mumbai", state: "Maharashtra",
    type: "Government", category: "Engineering", eligibleFor: ["12th", "degree"],
    minPercentage: 85, description: "Premier engineering institute of India.", established: 1958,
    rating: 4.9, fees: 200000, featured: true,
    courses: [
      { name: "B.Tech Computer Science", duration: "4 years", fees: 200000, seats: 120 },
      { name: "B.Tech Mechanical", duration: "4 years", fees: 200000, seats: 80 },
      { name: "M.Tech", duration: "2 years", fees: 150000, seats: 60 },
    ],
    placements: [{ year: 2024, avgPackage: 22, highestPackage: 120, placementRate: 98, topRecruiters: ["Google", "Microsoft", "Amazon", "Goldman Sachs"] }],
    facilities: ["Library", "Hostel", "Sports Complex", "Labs", "Cafeteria", "Wi-Fi Campus"],
    accreditation: ["NAAC A++", "NBA"],
  },
  {
    name: "Pune University", location: "Pune", state: "Maharashtra",
    type: "Government", category: "Arts", eligibleFor: ["12th", "degree"],
    minPercentage: 60, description: "One of the oldest universities in India offering diverse courses.",
    established: 1948, rating: 4.2, fees: 50000, featured: true,
    courses: [
      { name: "BA English", duration: "3 years", fees: 30000, seats: 200 },
      { name: "MA History", duration: "2 years", fees: 25000, seats: 100 },
      { name: "BBA", duration: "3 years", fees: 60000, seats: 150 },
    ],
    placements: [{ year: 2024, avgPackage: 6, highestPackage: 18, placementRate: 75, topRecruiters: ["TCS", "Infosys", "Wipro"] }],
    facilities: ["Library", "Hostel", "Sports Ground", "Cafeteria"],
    accreditation: ["NAAC A"],
  },
  {
    name: "Delhi ITI Rohini", location: "Delhi", state: "Delhi",
    type: "Government", category: "Engineering", eligibleFor: ["10th"],
    minPercentage: 55, description: "ITI institute offering vocational training after 10th.",
    established: 1980, rating: 3.8, fees: 15000,
    courses: [
      { name: "Electrician", duration: "2 years", fees: 15000, seats: 60 },
      { name: "Fitter", duration: "2 years", fees: 15000, seats: 60 },
      { name: "Computer Operator", duration: "1 year", fees: 12000, seats: 40 },
    ],
    placements: [{ year: 2024, avgPackage: 3, highestPackage: 6, placementRate: 85, topRecruiters: ["BHEL", "Local Industries"] }],
    facilities: ["Workshop", "Library", "Hostel"],
    accreditation: ["NCVT"],
  },
  {
    name: "XLRI Jamshedpur", location: "Jamshedpur", state: "Jharkhand",
    type: "Deemed", category: "Management", eligibleFor: ["degree"],
    minPercentage: 70, description: "Top MBA institution in India.", established: 1949,
    rating: 4.7, fees: 1200000, featured: true,
    courses: [
      { name: "PGDM Business Management", duration: "2 years", fees: 1200000, seats: 180 },
      { name: "PGDM Human Resources", duration: "2 years", fees: 1200000, seats: 120 },
    ],
    placements: [{ year: 2024, avgPackage: 32, highestPackage: 85, placementRate: 100, topRecruiters: ["McKinsey", "BCG", "Deloitte", "KPMG"] }],
    facilities: ["Library", "AC Classrooms", "Hostel", "Sports Complex", "Auditorium"],
    accreditation: ["AACSB", "NAAC A+"],
  },
  {
    name: "Symbiosis Law School", location: "Pune", state: "Maharashtra",
    type: "Deemed", category: "Law", eligibleFor: ["12th", "degree"],
    minPercentage: 65, description: "Top law school in India.",
    established: 1977, rating: 4.5, fees: 300000,
    courses: [
      { name: "BA LLB", duration: "5 years", fees: 280000, seats: 180 },
      { name: "BBA LLB", duration: "5 years", fees: 300000, seats: 120 },
      { name: "LLM", duration: "2 years", fees: 200000, seats: 60 },
    ],
    placements: [{ year: 2024, avgPackage: 9, highestPackage: 28, placementRate: 92, topRecruiters: ["AZB & Partners", "Khaitan & Co", "Cyril Amarchand"] }],
    facilities: ["Moot Court", "Library", "Hostel", "Canteen"],
    accreditation: ["NAAC A", "BCI"],
  },
  {
    name: "AIIMS New Delhi", location: "New Delhi", state: "Delhi",
    type: "Government", category: "Medical", eligibleFor: ["12th"],
    minPercentage: 90, description: "Premier medical institution in India.", established: 1956,
    rating: 4.95, fees: 100000, featured: true,
    courses: [
      { name: "MBBS", duration: "5.5 years", fees: 6500, seats: 100 },
      { name: "MD", duration: "3 years", fees: 5000, seats: 50 },
      { name: "B.Sc Nursing", duration: "4 years", fees: 10000, seats: 60 },
    ],
    placements: [{ year: 2024, avgPackage: 15, highestPackage: 45, placementRate: 100, topRecruiters: ["Government Hospitals", "Apollo", "Fortis", "Max Healthcare"] }],
    facilities: ["Hospital", "Research Labs", "Library", "Hostel", "Canteen"],
    accreditation: ["MCI", "NAAC A++"],
  },
];

await College.deleteMany({});
await College.insertMany(colleges);
console.log("✅ Sample colleges seeded successfully!");
process.exit(0);