import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";

const Apply = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [college, setCollege] = useState(null);

  const [form, setForm] = useState({
    studentName: user?.name || "",
    studentEmail: user?.email || "",
    studentPhone: "",
    educationLevel: user?.educationLevel || "12th",
    percentage: user?.percentage || "",
    passingYear: "",
    board: "",
    university: "",
    stream: "",
    address: "",
    courseApplied: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    API.get(`/colleges/${id}`)
      .then(res => setCollege(res.data))
      .catch(() => navigate("/colleges"));
  }, [id, navigate]);

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await API.post("/applications", {
        ...form,
        collegeId: id,
        isGuest: !user,
      });
      setSuccess(true);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
    setLoading(false);
  };

  if (success) return (
    <div style={styles.page}>
      <div style={styles.successCard}>
        <div style={styles.successIcon}>✅</div>
        <h2 style={styles.successTitle}>Application Submitted!</h2>
        <p style={styles.successSub}>Your application to <strong>{college?.name}</strong> has been received.</p>
        {!user && (
          <p style={styles.trackNote}>
            📧 Track your application status anytime using your email at{" "}
            <button style={styles.trackLink} onClick={() => navigate("/track")}>Track Application</button>
          </p>
        )}
        {user && (
          <button style={styles.dashBtn} onClick={() => navigate("/dashboard")}>
            View My Applications
          </button>
        )}
        <button style={styles.homeBtn} onClick={() => navigate("/colleges")}>
          Explore More Colleges
        </button>
      </div>
    </div>
  );

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.header}>
          <h1 style={styles.title}>Apply to College</h1>
          {college && (
            <div style={styles.collegeInfo}>
              <strong style={styles.collegeName}>{college.name}</strong>
              <span style={styles.collegeLocation}>📍 {college.location}, {college.state}</span>
              <span style={styles.minPct}>Min: {college.minPercentage}%</span>
            </div>
          )}
          {!user && (
            <div style={styles.guestNote}>
              ℹ️ Applying as guest. <button style={styles.loginLink} onClick={() => navigate("/login")}>Login</button> to track easily.
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          <h3 style={styles.section}>Personal Information</h3>
          <div style={styles.grid}>
            <Field label="Full Name *" value={form.studentName} onChange={v => set("studentName", v)} required />
            <Field label="Email *" type="email" value={form.studentEmail} onChange={v => set("studentEmail", v)} required />
            <Field label="Phone *" value={form.studentPhone} onChange={v => set("studentPhone", v)} required />
            <Field label="Address" value={form.address} onChange={v => set("address", v)} />
          </div>

          <h3 style={styles.section}>Education Details</h3>
          <div style={styles.grid}>
            <div style={styles.field}>
              <label style={styles.label}>Education Level *</label>
              <select style={styles.select} value={form.educationLevel} onChange={e => set("educationLevel", e.target.value)} required>
                <option value="10th">10th Pass</option>
                <option value="12th">12th Pass</option>
                <option value="degree">Degree Pass</option>
              </select>
            </div>
            <Field label="Percentage / CGPA *" type="number" value={form.percentage} onChange={v => set("percentage", v)} required />
            <Field label="Passing Year *" type="number" value={form.passingYear} onChange={v => set("passingYear", v)} required />
            <Field label="Stream (e.g. Science, Commerce)" value={form.stream} onChange={v => set("stream", v)} />
            {form.educationLevel !== "degree" && (
              <Field label="Board (e.g. CBSE, SSC)" value={form.board} onChange={v => set("board", v)} />
            )}
            {form.educationLevel === "degree" && (
              <Field label="University Name" value={form.university} onChange={v => set("university", v)} />
            )}
          </div>

          <h3 style={styles.section}>Course Preference</h3>
          <div style={styles.field}>
            <label style={styles.label}>Course Applying For *</label>
            {college?.courses?.length > 0 ? (
              <select style={styles.select} value={form.courseApplied} onChange={e => set("courseApplied", e.target.value)} required>
                <option value="">Select a course</option>
                {college.courses.map(c => (
                  <option key={c.name} value={c.name}>{c.name}</option>
                ))}
              </select>
            ) : (
              <input style={styles.input} placeholder="Enter course name" value={form.courseApplied} onChange={e => set("courseApplied", e.target.value)} required />
            )}
          </div>

          {error && <div style={styles.error}>{error}</div>}

          <button type="submit" style={styles.submitBtn} disabled={loading}>
            {loading ? "Submitting..." : "Submit Application →"}
          </button>
        </form>
      </div>
    </div>
  );
};

const Field = ({ label, type = "text", value, onChange, required }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
    <label style={{ color: "#9ca3af", fontSize: "0.85rem", fontWeight: 600 }}>{label}</label>
    <input
      type={type}
      style={{
        padding: "10px 14px", background: "#0f3460", border: "1px solid #1a3a6e",
        borderRadius: "8px", color: "#fff", fontSize: "0.95rem", outline: "none"
      }}
      value={value}
      onChange={e => onChange(e.target.value)}
      required={required}
    />
  </div>
);

const styles = {
  page: { background: "#0a0a1a", minHeight: "100vh", color: "#fff", padding: "2rem" },
  container: { maxWidth: 800, margin: "0 auto" },
  header: { marginBottom: "2rem" },
  title: { fontSize: "1.8rem", fontWeight: 800, marginBottom: "1rem" },
  collegeInfo: { display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap", marginBottom: "1rem" },
  collegeName: { color: "#e94560", fontSize: "1.1rem" },
  collegeLocation: { color: "#9ca3af", fontSize: "0.9rem" },
  minPct: { background: "#16213e", padding: "3px 10px", borderRadius: "20px", fontSize: "0.8rem", color: "#d1d5db" },
  guestNote: {
    background: "#16213e", border: "1px solid #0f3460", borderRadius: "8px",
    padding: "10px 14px", color: "#9ca3af", fontSize: "0.9rem"
  },
  loginLink: { background: "none", border: "none", color: "#e94560", cursor: "pointer", fontWeight: 600 },
  form: { background: "#16213e", border: "1px solid #0f3460", borderRadius: "16px", padding: "2rem" },
  section: { color: "#e94560", fontWeight: 700, fontSize: "1rem", margin: "1.5rem 0 1rem", borderBottom: "1px solid #0f3460", paddingBottom: "0.5rem" },
  grid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" },
  field: { display: "flex", flexDirection: "column", gap: "6px", marginBottom: "1rem" },
  label: { color: "#9ca3af", fontSize: "0.85rem", fontWeight: 600 },
  input: {
    padding: "10px 14px", background: "#0f3460", border: "1px solid #1a3a6e",
    borderRadius: "8px", color: "#fff", fontSize: "0.95rem", outline: "none"
  },
  select: {
    padding: "10px 14px", background: "#0f3460", border: "1px solid #1a3a6e",
    borderRadius: "8px", color: "#fff", fontSize: "0.95rem", outline: "none"
  },
  error: { background: "#450a0a", border: "1px solid #dc2626", borderRadius: "8px", padding: "10px 14px", color: "#fca5a5", marginBottom: "1rem" },
  submitBtn: {
    width: "100%", padding: "14px", background: "#e94560", color: "#fff",
    border: "none", borderRadius: "10px", fontWeight: 700, fontSize: "1rem", cursor: "pointer", marginTop: "1rem"
  },
  successCard: {
    maxWidth: 500, margin: "4rem auto", background: "#16213e", border: "1px solid #0f3460",
    borderRadius: "16px", padding: "3rem", textAlign: "center"
  },
  successIcon: { fontSize: "3rem", marginBottom: "1rem" },
  successTitle: { fontSize: "1.5rem", fontWeight: 800, marginBottom: "0.5rem" },
  successSub: { color: "#9ca3af", marginBottom: "1rem" },
  trackNote: { color: "#9ca3af", fontSize: "0.9rem", marginBottom: "1.5rem" },
  trackLink: { background: "none", border: "none", color: "#60a5fa", cursor: "pointer" },
  dashBtn: {
    display: "block", width: "100%", padding: "12px", background: "#e94560",
    color: "#fff", border: "none", borderRadius: "8px", fontWeight: 700, cursor: "pointer", marginBottom: "10px"
  },
  homeBtn: {
    display: "block", width: "100%", padding: "12px", background: "transparent",
    color: "#9ca3af", border: "1px solid #0f3460", borderRadius: "8px", cursor: "pointer"
  }
};

export default Apply;