import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";

const statusColors = {
  pending: "#fbbf24",
  under_review: "#60a5fa",
  accepted: "#22c55e",
  rejected: "#ef4444",
  waitlisted: "#a855f7",
};

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { navigate("/login"); return; }
    API.get("/applications/my")
      .then(res => setApplications(res.data))
      .finally(() => setLoading(false));
  }, [user, navigate]);

  if (loading) return <div style={styles.loading}>Loading...</div>;

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.header}>
          <div>
            <h1 style={styles.title}>Welcome, {user.name} 👋</h1>
            <p style={styles.sub}>{user.email} · {user.educationLevel && `${user.educationLevel} pass`}</p>
          </div>
          <button style={styles.exploreBtn} onClick={() => navigate("/colleges")}>
            + Explore Colleges
          </button>
        </div>

        {/* Stats */}
        <div style={styles.statsRow}>
          {[
            ["Total Applied", applications.length],
            ["Accepted", applications.filter(a => a.status === "accepted").length],
            ["Pending", applications.filter(a => a.status === "pending").length],
            ["Under Review", applications.filter(a => a.status === "under_review").length],
          ].map(([label, val]) => (
            <div key={label} style={styles.statBox}>
              <div style={styles.statVal}>{val}</div>
              <div style={styles.statLabel}>{label}</div>
            </div>
          ))}
        </div>

        {/* Applications */}
        <h2 style={styles.sectionTitle}>My Applications</h2>
        {applications.length === 0 ? (
          <div style={styles.empty}>
            <p>You haven't applied to any colleges yet.</p>
            <button style={styles.applyBtn} onClick={() => navigate("/colleges")}>
              Browse Colleges →
            </button>
          </div>
        ) : (
          <div style={styles.appList}>
            {applications.map(app => (
              <div key={app._id} style={styles.appCard}>
                <div style={styles.appLeft}>
                  <h3 style={styles.collegeName}>{app.college?.name}</h3>
                  <p style={styles.appInfo}>📍 {app.college?.location} · {app.college?.category}</p>
                  <p style={styles.appInfo}>🎓 Course: {app.courseApplied}</p>
                  <p style={styles.appInfo}>📅 Applied: {new Date(app.createdAt).toLocaleDateString()}</p>
                  {app.adminNote && (
                    <p style={styles.adminNote}>💬 Admin note: {app.adminNote}</p>
                  )}
                </div>
                <div style={styles.appRight}>
                  <span style={{ ...styles.statusBadge, background: statusColors[app.status] + "22", color: statusColors[app.status], border: `1px solid ${statusColors[app.status]}` }}>
                    {app.status.replace("_", " ").toUpperCase()}
                  </span>
                  <button style={styles.viewBtn} onClick={() => navigate(`/colleges/${app.college?._id}`)}>
                    View College
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  page: { background: "#0a0a1a", minHeight: "100vh", color: "#fff", padding: "2rem" },
  container: { maxWidth: 900, margin: "0 auto" },
  loading: { color: "#9ca3af", textAlign: "center", padding: "4rem" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "2rem", flexWrap: "wrap", gap: "1rem" },
  title: { fontSize: "1.8rem", fontWeight: 800, margin: 0 },
  sub: { color: "#9ca3af", margin: "0.5rem 0 0" },
  exploreBtn: {
    padding: "10px 20px", background: "#e94560", color: "#fff",
    border: "none", borderRadius: "8px", fontWeight: 700, cursor: "pointer"
  },
  statsRow: { display: "flex", gap: "1rem", marginBottom: "2rem", flexWrap: "wrap" },
  statBox: {
    flex: 1, minWidth: 120, background: "#16213e", border: "1px solid #0f3460",
    borderRadius: "12px", padding: "1.25rem", textAlign: "center"
  },
  statVal: { fontSize: "2rem", fontWeight: 800, color: "#e94560" },
  statLabel: { color: "#9ca3af", fontSize: "0.85rem", marginTop: "4px" },
  sectionTitle: { fontSize: "1.2rem", fontWeight: 700, marginBottom: "1rem" },
  empty: { textAlign: "center", color: "#9ca3af", padding: "3rem", background: "#16213e", borderRadius: "12px" },
  applyBtn: { marginTop: "1rem", padding: "10px 24px", background: "#e94560", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: 600 },
  appList: { display: "flex", flexDirection: "column", gap: "1rem" },
  appCard: {
    background: "#16213e", border: "1px solid #0f3460", borderRadius: "12px",
    padding: "1.25rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem"
  },
  appLeft: { flex: 1 },
  appRight: { display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "10px" },
  collegeName: { color: "#fff", fontWeight: 700, margin: "0 0 0.5rem", fontSize: "1rem" },
  appInfo: { color: "#9ca3af", fontSize: "0.85rem", margin: "3px 0" },
  adminNote: { color: "#60a5fa", fontSize: "0.85rem", margin: "6px 0 0", fontStyle: "italic" },
  statusBadge: { padding: "4px 12px", borderRadius: "20px", fontWeight: 700, fontSize: "0.75rem" },
  viewBtn: {
    padding: "6px 14px", background: "transparent", border: "1px solid #0f3460",
    color: "#9ca3af", borderRadius: "6px", cursor: "pointer", fontSize: "0.85rem"
  }
};

export default Dashboard;