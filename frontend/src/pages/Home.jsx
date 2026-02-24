import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import CollegeCard from "../components/Collegecard";

const Home = () => {
  const [search, setSearch] = useState("");
  const [featured, setFeatured] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    API.get("/colleges/featured")
      .then(res => setFeatured(res.data))
      .catch(() => {});
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/colleges?search=${search}`);
  };

  return (
    <div style={styles.page}>
      {/* Hero */}
      <section style={styles.hero}>
        <h1 style={styles.heroTitle}>Find Your <span style={styles.accent}>Perfect College</span></h1>
        <p style={styles.heroSub}>
          After 10th, 12th, or Degree — discover colleges that match your marks and dreams.
        </p>
        <form onSubmit={handleSearch} style={styles.searchBox}>
          <input
            style={styles.searchInput}
            placeholder="Search by college name, city, or state..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <button type="submit" style={styles.searchBtn}>Search</button>
        </form>
        <div style={styles.quickLinks}>
          <button onClick={() => navigate("/colleges?eligibleFor=10th")} style={styles.ql}>After 10th</button>
          <button onClick={() => navigate("/colleges?eligibleFor=12th")} style={styles.ql}>After 12th</button>
          <button onClick={() => navigate("/colleges?eligibleFor=degree")} style={styles.ql}>After Degree</button>
        </div>
      </section>

      {/* Stats */}
      <section style={styles.stats}>
        {[["500+", "Colleges"], ["50K+", "Students Helped"], ["20+", "States"], ["95%", "Success Rate"]].map(([num, label]) => (
          <div key={label} style={styles.statBox}>
            <div style={styles.statNum}>{num}</div>
            <div style={styles.statLabel}>{label}</div>
          </div>
        ))}
      </section>

      {/* Find My Match CTA */}
      <section style={styles.matchCTA}>
        <h2 style={styles.sectionTitle}>🎯 Not Sure Where to Apply?</h2>
        <p style={styles.matchSub}>Enter your marks and we'll find colleges where you're eligible</p>
        <button onClick={() => navigate("/match")} style={styles.matchBtn}>
          Find My College Match →
        </button>
      </section>

      {/* Featured Colleges */}
      {featured.length > 0 && (
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>⭐ Featured Colleges</h2>
          <div style={styles.grid}>
            {featured.map(c => <CollegeCard key={c._id} college={c} />)}
          </div>
        </section>
      )}

      {/* Categories */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>Browse by Category</h2>
        <div style={styles.catGrid}>
          {["Engineering", "Medical", "Arts", "Commerce", "Science", "Management", "Law"].map(cat => (
            <button
              key={cat}
              style={styles.catBtn}
              onClick={() => navigate(`/colleges?category=${cat}`)}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};

const styles = {
  page: { background: "#0a0a1a", minHeight: "100vh", color: "#fff" },
  hero: {
    textAlign: "center", padding: "5rem 2rem 3rem",
    background: "linear-gradient(180deg, #1a1a2e 0%, #0a0a1a 100%)"
  },
  heroTitle: { fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 800, margin: "0 0 1rem" },
  accent: { color: "#e94560" },
  heroSub: { color: "#9ca3af", fontSize: "1.1rem", maxWidth: 600, margin: "0 auto 2rem" },
  searchBox: { display: "flex", maxWidth: 600, margin: "0 auto", gap: "10px" },
  searchInput: {
    flex: 1, padding: "14px 18px", borderRadius: "10px", border: "2px solid #0f3460",
    background: "#16213e", color: "#fff", fontSize: "1rem", outline: "none"
  },
  searchBtn: {
    padding: "14px 28px", background: "#e94560", color: "#fff", border: "none",
    borderRadius: "10px", fontWeight: 700, cursor: "pointer", fontSize: "1rem"
  },
  quickLinks: { display: "flex", justifyContent: "center", gap: "1rem", marginTop: "1.5rem" },
  ql: {
    padding: "8px 20px", borderRadius: "20px", border: "1px solid #e94560",
    background: "transparent", color: "#e94560", cursor: "pointer", fontWeight: 600
  },
  stats: {
    display: "flex", justifyContent: "center", gap: "2rem", flexWrap: "wrap",
    padding: "2rem", background: "#16213e"
  },
  statBox: { textAlign: "center" },
  statNum: { fontSize: "2rem", fontWeight: 800, color: "#e94560" },
  statLabel: { color: "#9ca3af", fontSize: "0.9rem" },
  matchCTA: {
    textAlign: "center", padding: "3rem 2rem",
    background: "linear-gradient(135deg, #1a1a2e, #16213e)"
  },
  matchSub: { color: "#9ca3af", margin: "0.5rem 0 1.5rem" },
  matchBtn: {
    padding: "14px 32px", background: "#e94560", color: "#fff", border: "none",
    borderRadius: "10px", fontWeight: 700, fontSize: "1rem", cursor: "pointer"
  },
  section: { padding: "3rem 2rem" },
  sectionTitle: { fontSize: "1.5rem", fontWeight: 700, marginBottom: "1.5rem", color: "#fff" },
  grid: {
    display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1.5rem"
  },
  catGrid: { display: "flex", flexWrap: "wrap", gap: "1rem" },
  catBtn: {
    padding: "10px 24px", borderRadius: "8px", border: "1px solid #0f3460",
    background: "#16213e", color: "#fff", cursor: "pointer", fontWeight: 600,
    fontSize: "0.9rem", transition: "all 0.2s"
  }
};

export default Home;