import Application from "../models/application.js";
import College from "../models/college.js";

// POST /api/applications - logged in or guest
export const createApplication = async (req, res) => {
  try {
    const {
      studentName, studentEmail, studentPhone,
      educationLevel, percentage, passingYear,
      board, university, stream, address,
      collegeId, courseApplied, isGuest
    } = req.body;

    // Check college exists
    const college = await College.findById(collegeId);
    if (!college) return res.status(404).json({ message: "College not found" });

    // Check eligibility
    if (!college.eligibleFor.includes(educationLevel)) {
      return res.status(400).json({ message: `This college does not accept ${educationLevel} students` });
    }
    if (percentage < college.minPercentage) {
      return res.status(400).json({
        message: `Minimum ${college.minPercentage}% required. Your percentage: ${percentage}%`
      });
    }

    // Check duplicate application
    const existing = await Application.findOne({ studentEmail, college: collegeId });
    if (existing) {
      return res.status(400).json({ message: "You have already applied to this college" });
    }

    const application = await Application.create({
      studentName, studentEmail, studentPhone,
      educationLevel, percentage, passingYear,
      board, university, stream, address,
      college: collegeId,
      courseApplied,
      user: req.user?._id || null,
      isGuest: isGuest || !req.user,
    });

    await application.populate("college", "name location");
    res.status(201).json(application);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /api/applications/my - student's applications (logged in)
export const getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({ user: req.user._id })
      .populate("college", "name location category type")
      .sort({ createdAt: -1 });
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /api/applications/track?email=x - guest tracking
export const trackApplication = async (req, res) => {
  try {
    const { email } = req.query;
    if (!email) return res.status(400).json({ message: "Email required" });

    const applications = await Application.find({ studentEmail: email })
      .populate("college", "name location category type")
      .sort({ createdAt: -1 });

    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /api/applications - admin: all applications
export const getAllApplications = async (req, res) => {
  try {
    const { status, college, page = 1, limit = 20 } = req.query;
    const query = {};
    if (status) query.status = status;
    if (college) query.college = college;

    const skip = (page - 1) * limit;
    const total = await Application.countDocuments(query);
    const applications = await Application.find(query)
      .populate("college", "name location")
      .populate("user", "name email")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    res.json({ applications, total });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// PUT /api/applications/:id/status - admin: update status
export const updateApplicationStatus = async (req, res) => {
  try {
    const { status, adminNote } = req.body;
    const application = await Application.findByIdAndUpdate(
      req.params.id,
      { status, adminNote },
      { new: true }
    ).populate("college", "name location");

    if (!application) return res.status(404).json({ message: "Application not found" });
    res.json(application);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};