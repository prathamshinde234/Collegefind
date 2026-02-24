import { Link } from "react-router-dom";

const CollegeCard = ({ college }) => {
  const badgeColor = {
    Government: "#22c55e",
    Private: "#3b82f6",
    Deemed: "#a855f7",
  };

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <div style={styles.logoPlaceholder}>
          {college.name.charAt(0)}
        </div>
        <div>
          <span style={{ ...styles.badge, background: badgeColor[college.type] || "#666" }}>
            {college.type}
          </span>
          {college.featured && <span style={styles.featured}>⭐ Featured</span>}
        </div>
      </div>

      <h3 style={styles.name}>{college.name}</h3>
      <p style={styles.location}>📍 {college.location}, {college.state}</p>
      <p style={styles.category}>🎓 {college.category}</p>

      <div style={styles.row}>
        <span style={styles.stat}>Min: {college.minPercentage}%</span>
        <span style={styles.stat}>⭐ {college.rating || "N/A"}</span>
        {college.fees && <span style={styles.stat}>₹{(college.fees / 100000).toFixed(1)}L/yr</span>}
      </div>

      <div style={styles.tags}>
        {college.eligibleFor?.map(e => (
          <span key={e} style={styles.tag}>{e}</span>
        ))}
      </div>

      <Link to={`/colleges/${college._id}`} style={styles.viewBtn}>
        View Details →
      </Link>
    </div>
  );
};

const styles = {
  card: {
    background: "#16213e", borderRadius: "12px", padding: "1.25rem",
    border: "1px solid #0f3460", transition: "transform 0.2s, box-shadow 0.2s",
    display: "flex", flexDirection: "column", gap: "8px"
  },
  header: { display: "flex", alignItems: "center", justifyContent: "space-between" },
  logoPlaceholder: {
    width: 44, height: 44, borderRadius: "10px", background: "#e94560",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontWeight: 700, fontSize: "1.2rem", color: "#fff"
  },
  badge: { padding: "2px 8px", borderRadius: "20px", fontSize: "0.75rem", color: "#fff", fontWeight: 600 },
  featured: { marginLeft: "6px", fontSize: "0.75rem", color: "#fbbf24" },
  name: { color: "#fff", fontSize: "1rem", fontWeight: 700, margin: 0, lineHeight: 1.3 },
  location: { color: "#9ca3af", fontSize: "0.85rem", margin: 0 },
  category: { color: "#60a5fa", fontSize: "0.85rem", margin: 0 },
  row: { display: "flex", gap: "1rem" },
  stat: { fontSize: "0.8rem", color: "#d1d5db", background: "#0f3460", padding: "2px 8px", borderRadius: "4px" },
  tags: { display: "flex", gap: "6px", flexWrap: "wrap" },
  tag: {
    fontSize: "0.75rem", padding: "2px 8px", borderRadius: "20px",
    background: "#1a1a2e", border: "1px solid #e94560", color: "#e94560"
  },
  viewBtn: {
    display: "inline-block", marginTop: "6px", color: "#e94560",
    textDecoration: "none", fontWeight: 600, fontSize: "0.9rem"
  }
};

export default CollegeCard;