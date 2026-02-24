import { useState } from "react";
import API from "../services/api";
import CollegeCard from "../components/Collegecard";

const Match = () => {
  const [form, setForm] = useState({ educationLevel: "12th", percentage: "", category: "", state: "" });
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await API.post("/colleges/match", form);
      setResults(data);
    } catch {
      alert("Something went wrong");
    }
    setLoading(false);
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.title}>🎯 Find Your College Match</h1>
        <p style={styles.sub}>Enter your details and we'll show you colleges where you're eligible to apply</p>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.formGrid}>
            <div style={styles.field}>
              <label style={styles.label}>Education Level *</label>
              <select
                style={styles.select}
                value={form.educationLevel}
                onChange={e => setForm(f => ({ ...f, educationLevel: e.target.value }))}
                required
              >
                <option value="10th">Passed 10th</option>
                <option value="12th">Passed 12th</option>
                <option value="degree">Passed Degree</option>
              </select>
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Your Percentage / CGPA *</label>
              <input
                style={styles.input}
                type="number"
                min="0" max="100"
                placeholder="e.g. 75"
                value={form.percentage}
                onChange={e => setForm(f => ({ ...f, percentage: e.target.value }))}
                required
              />
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Preferred Category</label>
              <select
                style={styles.select}
                value={form.category}
                onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
              >
                <option value="">Any Category</option>
                {["Engineering", "Medical", "Arts", "Commerce", "Science", "Management", "Law", "Other"].map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Preferred State</label>
              <input
                style={styles.input}
                placeholder="e.g. Maharashtra (optional)"
                value={form.state}
                onChange={e => setForm(f => ({ ...f, state: e.target.value }))}
              />
            </div>
          </div>

          <button type="submit" style={styles.btn} disabled={loading}>
            {loading ? "Finding matches..." : "Find My Matches 🔍"}
          </button>
        </form>

        {results && (
          <div style={styles.results}>
            <h2 style={styles.resultsTitle}>
              {results.count > 0
                ? `✅ Found ${results.count} colleges matching your criteria`
                : "❌ No colleges found. Try lowering your percentage or changing filters."}
            </h2>
            <div style={styles.grid}>
              {results.colleges.map(c => <CollegeCard key={c._id} college={c} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  page: { background: "#0a0a1a", minHeight: "100vh", color: "#fff", padding: "3rem 2rem" },
  container: { maxWidth: 900, margin: "0 auto" },
  title: { fontSize: "2rem", fontWeight: 800, marginBottom: "0.5rem" },
  sub: { color: "#9ca3af", marginBottom: "2rem" },
  form: { background: "#16213e", border: "1px solid #0f3460", borderRadius: "16px", padding: "2rem" },
  formGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", marginBottom: "1.5rem" },
  field: { display: "flex", flexDirection: "column", gap: "6px" },
  label: { color: "#9ca3af", fontSize: "0.85rem", fontWeight: 600 },
  input: {
    padding: "10px 14px", background: "#0f3460", border: "1px solid #1a3a6e",
    borderRadius: "8px", color: "#fff", fontSize: "0.95rem", outline: "none"
  },
  select: {
    padding: "10px 14px", background: "#0f3460", border: "1px solid #1a3a6e",
    borderRadius: "8px", color: "#fff", fontSize: "0.95rem", outline: "none"
  },
  btn: {
    width: "100%", padding: "14px", background: "#e94560", color: "#fff",
    border: "none", borderRadius: "10px", fontWeight: 700, fontSize: "1rem", cursor: "pointer"
  },
  results: { marginTop: "2.5rem" },
  resultsTitle: { fontSize: "1.1rem", fontWeight: 600, marginBottom: "1.5rem", color: "#d1d5db" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1.5rem" }
};

export default Match;