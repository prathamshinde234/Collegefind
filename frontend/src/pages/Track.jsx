import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

const statusColors = {
  pending: "#fbbf24",
  under_review: "#60a5fa",
  accepted: "#22c55e",
  rejected: "#ef4444",
  waitlisted: "#a855f7",
};

const Track = () => {
  const [email, setEmail] = useState("");
  const [applications, setApplications] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleTrack = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await API.get(`/applications/track?email=${email}`);
      setApplications(data);
    } catch {
      setApplications([]);
    }
    setLoading(false);
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.title}>📋 Track Your Application</h1>
        <p style={styles.sub}>Enter the email you used while applying to see your application status</p>

        <form onSubmit={handleTrack} style={styles.form}>
          <input
            style={styles.input}
            type="email"
            placeholder="Your email address"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
          <button type="submit" style={styles.btn} disabled={loading}>
            {loading ? "Searching..." : "Track →"}
          </button>
        </form>

        {applications !== null && (
          <div style={styles.results}>
            {applications.length === 0 ? (
              <div style={styles.empty}>No applications found for this email.</div>
            ) : (
              <>
                <h2 style={styles.resultsTitle}>{applications.length} Application(s) Found</h2>
                {applications.map(app => (
                  <div key={app._id} style={styles.card}>
                    <div style={styles.cardLeft}>
                      <h3 style={styles.collegeName}>{app.college?.name}</h3>
                      <p style={styles.info}>📍 {app.college?.location} · {app.college?.type}</p>
                      <p style={styles.info}>🎓 {app.courseApplied}</p>
                      <p style={styles.info}>📅 {new Date(app.createdAt).toLocaleDateString()}</p>
                      {app.adminNote && <p style={styles.note}>💬 {app.adminNote}</p>}
                    </div>
                    <div style={styles.cardRight}>
                      <span style={{ ...styles.badge, background: statusColors[app.status] + "22", color: statusColors[app.status], border: `1px solid ${statusColors[app.status]}` }}>
                        {app.status.replace("_", " ").toUpperCase()}
                      </span>
                      <button style={styles.viewBtn} onClick={() => navigate(`/colleges/${app.college?._id}`)}>
                        View College
                      </button>
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  page: { background: "#0a0a1a", minHeight: "100vh", color: "#fff", padding: "3rem 2rem" },
  container: { maxWidth: 700, margin: "0 auto" },
  title: { fontSize: "2rem", fontWeight: 800, marginBottom: "0.5rem" },
  sub: { color: "#9ca3af", marginBottom: "2rem" },
  form: { display: "flex", gap: "1rem", marginBottom: "2rem" },
  input: {
    flex: 1, padding: "12px 16px", background: "#16213e", border: "1px solid #0f3460",
    borderRadius: "8px", color: "#fff", fontSize: "0.95rem", outline: "none"
  },
  btn: {
    padding: "12px 24px", background: "#e94560", color: "#fff", border: "none",
    borderRadius: "8px", fontWeight: 700, cursor: "pointer"
  },
  results: { marginTop: "1rem" },
  resultsTitle: { fontSize: "1.1rem", fontWeight: 600, marginBottom: "1rem", color: "#d1d5db" },
  empty: { color: "#9ca3af", textAlign: "center", padding: "2rem", background: "#16213e", borderRadius: "12px" },
  card: {
    background: "#16213e", border: "1px solid #0f3460", borderRadius: "12px",
    padding: "1.25rem", display: "flex", justifyContent: "space-between", alignItems: "center",
    marginBottom: "1rem", flexWrap: "wrap", gap: "1rem"
  },
  cardLeft: { flex: 1 },
  cardRight: { display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "10px" },
  collegeName: { color: "#fff", fontWeight: 700, margin: "0 0 0.5rem" },
  info: { color: "#9ca3af", fontSize: "0.85rem", margin: "3px 0" },
  note: { color: "#60a5fa", fontSize: "0.85rem", fontStyle: "italic", margin: "6px 0 0" },
  badge: { padding: "4px 12px", borderRadius: "20px", fontWeight: 700, fontSize: "0.75rem" },
  viewBtn: {
    padding: "6px 14px", background: "transparent", border: "1px solid #0f3460",
    color: "#9ca3af", borderRadius: "6px", cursor: "pointer", fontSize: "0.85rem"
  }
};

export default Track;