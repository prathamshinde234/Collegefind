import College from "../models/college.js";

// GET /api/colleges - with filters
export const getColleges = async (req, res) => {
  try {
    const { search, category, type, state, eligibleFor, minPercentage, page = 1, limit = 12 } = req.query;

    const query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { location: { $regex: search, $options: "i" } },
        { state: { $regex: search, $options: "i" } },
      ];
    }
    if (category) query.category = category;
    if (type) query.type = type;
    if (state) query.state = { $regex: state, $options: "i" };
    if (eligibleFor) query.eligibleFor = { $in: [eligibleFor] };
    if (minPercentage) query.minPercentage = { $lte: Number(minPercentage) };

    const skip = (page - 1) * limit;
    const total = await College.countDocuments(query);
    const colleges = await College.find(query)
      .sort({ featured: -1, rating: -1 })
      .skip(skip)
      .limit(Number(limit));

    res.json({ colleges, total, page: Number(page), pages: Math.ceil(total / limit) });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /api/colleges/:id
export const getCollegeById = async (req, res) => {
  try {
    const college = await College.findById(req.params.id);
    if (!college) return res.status(404).json({ message: "College not found" });
    res.json(college);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST /api/colleges - admin only
export const createCollege = async (req, res) => {
  try {
    const college = await College.create(req.body);
    res.status(201).json(college);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// PUT /api/colleges/:id - admin only
export const updateCollege = async (req, res) => {
  try {
    const college = await College.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!college) return res.status(404).json({ message: "College not found" });
    res.json(college);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE /api/colleges/:id - admin only
export const deleteCollege = async (req, res) => {
  try {
    await College.findByIdAndDelete(req.params.id);
    res.json({ message: "College removed" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /api/colleges/featured
export const getFeaturedColleges = async (req, res) => {
  try {
    const colleges = await College.find({ featured: true }).limit(6);
    res.json(colleges);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST /api/colleges/match - criteria-based matching
export const matchColleges = async (req, res) => {
  try {
    const { educationLevel, percentage, category, state } = req.body;

    const query = {
      eligibleFor: { $in: [educationLevel] },
      minPercentage: { $lte: Number(percentage) },
    };
    if (category) query.category = category;
    if (state) query.state = { $regex: state, $options: "i" };

    const colleges = await College.find(query).sort({ rating: -1 });
    res.json({ colleges, count: colleges.length });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};