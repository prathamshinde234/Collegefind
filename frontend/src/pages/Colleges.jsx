import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import API from "../services/api";
import CollegeCard from "../components/Collegecard";

const Colleges = () => {
  const [searchParams] = useSearchParams();
  const [colleges, setColleges] = useState([]);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);

  const [filters, setFilters] = useState({
    search: searchParams.get("search") || "",
    category: searchParams.get("category") || "",
    type: searchParams.get("type") || "",
    state: searchParams.get("state") || "",
    eligibleFor: searchParams.get("eligibleFor") || "",
    minPercentage: searchParams.get("minPercentage") || "",
  });

  useEffect(() => {
    const controller = new AbortController();
    const fetchColleges = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        Object.entries(filters).forEach(([k, v]) => { if (v) params.set(k, v); });
        params.set("page", page);
        const { data } = await API.get(`/colleges?${params}`, { signal: controller.signal });
        if (!controller.signal.aborted) {
          setColleges(data.colleges);
          setTotal(data.total);
        }
      } catch (err) {
        if (!controller.signal.aborted) console.error(err);
      }
      if (!controller.signal.aborted) setLoading(false);
    };
    fetchColleges();
    return () => controller.abort();
  }, [filters, page]);

  const handleFilter = (key, val) => {
    setFilters(f => ({ ...f, [key]: val }));
    setPage(1);
  };

  return (
    <div style={styles.page}>
      <div style={styles.sidebar}>
        <h3 style={styles.filterTitle}>Filters</h3>

        <input
          style={styles.input}
          placeholder="Search colleges..."
          value={filters.search}
          onChange={e => handleFilter("search", e.target.value)}
        />

        <label style={styles.label}>Education Level</label>
        <select style={styles.select} value={filters.eligibleFor} onChange={e => handleFilter("eligibleFor", e.target.value)}>
          <option value="">All</option>
          <option value="10th">After 10th</option>
          <option value="12th">After 12th</option>
          <option value="degree">After Degree</option>
        </select>

        <label style={styles.label}>Category</label>
        <select style={styles.select} value={filters.category} onChange={e => handleFilter("category", e.target.value)}>
          <option value="">All Categories</option>
          {["Engineering", "Medical", "Arts", "Commerce", "Science", "Management", "Law", "Other"].map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <label style={styles.label}>Type</label>
        <select style={styles.select} value={filters.type} onChange={e => handleFilter("type", e.target.value)}>
          <option value="">All Types</option>
          <option value="Government">Government</option>
          <option value="Private">Private</option>
          <option value="Deemed">Deemed</option>
        </select>

        <label style={styles.label}>State</label>
        <input
          style={styles.input}
          placeholder="e.g. Maharashtra"
          value={filters.state}
          onChange={e => handleFilter("state", e.target.value)}
        />

        <label style={styles.label}>My Percentage</label>
        <input
          style={styles.input}
          type="number"
          placeholder="e.g. 75"
          value={filters.minPercentage}
          onChange={e => handleFilter("minPercentage", e.target.value)}
        />

        <button style={styles.clearBtn} onClick={() => setFilters({ search: "", category: "", type: "", state: "", eligibleFor: "", minPercentage: "" })}>
          Clear Filters
        </button>
      </div>

      <div style={styles.main}>
        <div style={styles.header}>
          <h2 style={styles.title}>Explore Colleges</h2>
          <span style={styles.count}>{total} colleges found</span>
        </div>

        {loading ? (
          <div style={styles.loading}>Loading colleges...</div>
        ) : colleges.length === 0 ? (
          <div style={styles.empty}>No colleges found. Try adjusting your filters.</div>
        ) : (
          <div style={styles.grid}>
            {colleges.map(c => <CollegeCard key={c._id} college={c} />)}
          </div>
        )}

        {total > 12 && (
          <div style={styles.pagination}>
            <button style={styles.pageBtn} disabled={page === 1} onClick={() => setPage(p => p - 1)}>← Prev</button>
            <span style={{ color: "#9ca3af" }}>Page {page}</span>
            <button style={styles.pageBtn} disabled={colleges.length < 12} onClick={() => setPage(p => p + 1)}>Next →</button>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  page: { display: "flex", background: "#0a0a1a", minHeight: "100vh", color: "#fff" },
  sidebar: {
    width: 260, minWidth: 260, padding: "2rem 1.5rem",
    background: "#16213e", borderRight: "1px solid #0f3460", display: "flex", flexDirection: "column", gap: "8px"
  },
  filterTitle: { color: "#e94560", fontWeight: 700, marginBottom: "1rem", fontSize: "1.1rem" },
  label: { color: "#9ca3af", fontSize: "0.8rem", fontWeight: 600, marginTop: "8px" },
  input: {
    padding: "8px 12px", background: "#0f3460", border: "1px solid #1a3a6e",
    borderRadius: "6px", color: "#fff", fontSize: "0.85rem", outline: "none", width: "100%", boxSizing: "border-box"
  },
  select: {
    padding: "8px 12px", background: "#0f3460", border: "1px solid #1a3a6e",
    borderRadius: "6px", color: "#fff", fontSize: "0.85rem", outline: "none", width: "100%"
  },
  clearBtn: {
    marginTop: "1rem", padding: "8px", background: "transparent",
    border: "1px solid #e94560", color: "#e94560", borderRadius: "6px", cursor: "pointer"
  },
  main: { flex: 1, padding: "2rem" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" },
  title: { fontSize: "1.5rem", fontWeight: 700, color: "#fff", margin: 0 },
  count: { color: "#9ca3af", fontSize: "0.9rem" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1.5rem" },
  loading: { color: "#9ca3af", textAlign: "center", padding: "3rem" },
  empty: { color: "#9ca3af", textAlign: "center", padding: "3rem" },
  pagination: { display: "flex", justifyContent: "center", gap: "1rem", marginTop: "2rem", alignItems: "center" },
  pageBtn: {
    padding: "8px 18px", background: "#16213e", border: "1px solid #0f3460",
    color: "#fff", borderRadius: "6px", cursor: "pointer"
  }
};

export default Colleges;