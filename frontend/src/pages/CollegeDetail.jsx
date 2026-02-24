import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";

const CollegeDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [college, setCollege] = useState(null);
  const [tab, setTab] = useState("overview");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get(`/colleges/${id}`)
      .then(res => setCollege(res.data))
      .catch(() => navigate("/colleges"))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  if (loading) return <div style={styles.loading}>Loading...</div>;
  if (!college) return null;

  const tabs = ["overview", "courses", "placements", "campus", "contact"];

  return (
    <div style={styles.page}>
      {/* Header Banner */}
      <div style={styles.banner}>
        <div style={styles.bannerOverlay}>
          <div style={styles.logoLarge}>{college.name.charAt(0)}</div>
          <div>
            <h1 style={styles.collegeName}>{college.name}</h1>
            <p style={styles.collegeInfo}>
              📍 {college.location}, {college.state} &nbsp;|&nbsp;
              🏛️ {college.type} &nbsp;|&nbsp;
              🎓 {college.category} &nbsp;|&nbsp;
              Est. {college.established}
            </p>
            <div style={styles.badges}>
              {college.accreditation?.map(a => (
                <span key={a} style={styles.badge}>{a}</span>
              ))}
              {college.eligibleFor?.map(e => (
                <span key={e} style={{ ...styles.badge, background: "#e94560" }}>{e} eligible</span>
              ))}
            </div>
          </div>
          <button
            style={styles.applyBtn}
            onClick={() => navigate(`/apply/${college._id}`)}
          >
            Apply Now
          </button>
        </div>
      </div>

      {/* Quick stats */}
      <div style={styles.statsBar}>
        <div style={styles.stat}><strong style={styles.statVal}>⭐ {college.rating || "N/A"}</strong><span>Rating</span></div>
        <div style={styles.stat}><strong style={styles.statVal}>{college.minPercentage}%</strong><span>Min %</span></div>
        {college.fees && <div style={styles.stat}><strong style={styles.statVal}>₹{(college.fees / 100000).toFixed(1)}L</strong><span>Per Year</span></div>}
        <div style={styles.stat}><strong style={styles.statVal}>{college.courses?.length || 0}</strong><span>Courses</span></div>
      </div>

      {/* Tabs */}
      <div style={styles.tabs}>
        {tabs.map(t => (
          <button
            key={t}
            style={{ ...styles.tab, ...(tab === t ? styles.tabActive : {}) }}
            onClick={() => setTab(t)}
          >
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      <div style={styles.content}>
        {tab === "overview" && (
          <div>
            <h2 style={styles.sectionTitle}>About</h2>
            <p style={styles.desc}>{college.description || "No description available."}</p>
            {college.facilities?.length > 0 && (
              <>
                <h3 style={styles.subTitle}>Facilities</h3>
                <div style={styles.tagList}>
                  {college.facilities.map(f => <span key={f} style={styles.tag}>{f}</span>)}
                </div>
              </>
            )}
          </div>
        )}

        {tab === "courses" && (
          <div>
            <h2 style={styles.sectionTitle}>Available Courses</h2>
            {college.courses?.length === 0 ? (
              <p style={styles.empty}>No courses listed yet.</p>
            ) : (
              <div style={styles.courseGrid}>
                {college.courses?.map((course, i) => (
                  <div key={i} style={styles.courseCard}>
                    <h3 style={styles.courseName}>{course.name}</h3>
                    <p style={styles.courseInfo}>⏱ Duration: {course.duration}</p>
                    {course.fees && <p style={styles.courseInfo}>💰 Fees: ₹{course.fees?.toLocaleString()}</p>}
                    {course.seats && <p style={styles.courseInfo}>💺 Seats: {course.seats}</p>}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === "placements" && (
          <div>
            <h2 style={styles.sectionTitle}>Placement Records</h2>
            {college.placements?.length === 0 ? (
              <p style={styles.empty}>No placement data available.</p>
            ) : (
              college.placements?.map((p, i) => (
                <div key={i} style={styles.placementCard}>
                  <h3 style={styles.placementYear}>Batch {p.year}</h3>
                  <div style={styles.placementStats}>
                    <div style={styles.pStat}><div style={styles.pVal}>₹{p.avgPackage}L</div><div style={styles.pLabel}>Avg Package</div></div>
                    <div style={styles.pStat}><div style={styles.pVal}>₹{p.highestPackage}L</div><div style={styles.pLabel}>Highest Package</div></div>
                    <div style={styles.pStat}><div style={styles.pVal}>{p.placementRate}%</div><div style={styles.pLabel}>Placement Rate</div></div>
                  </div>
                  {p.topRecruiters?.length > 0 && (
                    <div>
                      <p style={styles.subTitle}>Top Recruiters</p>
                      <div style={styles.tagList}>
                        {p.topRecruiters.map(r => <span key={r} style={styles.tag}>{r}</span>)}
                      </div>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {tab === "campus" && (
          <div>
            <h2 style={styles.sectionTitle}>Campus</h2>
            {college.campusImages?.length === 0 ? (
              <p style={styles.empty}>No campus images available.</p>
            ) : (
              <div style={styles.imageGrid}>
                {college.campusImages?.map((img, i) => (
                  <img key={i} src={img} alt={`campus-${i}`} style={styles.campusImg} />
                ))}
              </div>
            )}
          </div>
        )}

        {tab === "contact" && (
          <div>
            <h2 style={styles.sectionTitle}>Contact Information</h2>
            <div style={styles.contactCard}>
              {college.phone && <p style={styles.contactItem}>📞 {college.phone}</p>}
              {college.email && <p style={styles.contactItem}>📧 {college.email}</p>}
              {college.website && (
                <a href={college.website} target="_blank" rel="noreferrer" style={styles.contactLink}>
                  🌐 Visit Website
                </a>
              )}
              <p style={styles.contactItem}>📍 {college.location}, {college.state}</p>
            </div>
          </div>
        )}
      </div>

      {/* Floating Apply Button */}
      <div style={styles.floatingApply}>
        <button style={styles.applyBtnLarge} onClick={() => navigate(`/apply/${college._id}`)}>
          Apply to {college.name.split(" ").slice(0, 2).join(" ")} →
        </button>
      </div>
    </div>
  );
};

const styles = {
  page: { background: "#0a0a1a", minHeight: "100vh", color: "#fff", paddingBottom: "5rem" },
  loading: { color: "#9ca3af", textAlign: "center", padding: "4rem" },
  banner: { background: "linear-gradient(135deg, #1a1a2e, #16213e)", padding: "2rem" },
  bannerOverlay: { display: "flex", alignItems: "flex-start", gap: "1.5rem", maxWidth: 1000, margin: "0 auto", flexWrap: "wrap" },
  logoLarge: {
    width: 80, height: 80, minWidth: 80, borderRadius: "16px", background: "#e94560",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontWeight: 800, fontSize: "2rem", color: "#fff"
  },
  collegeName: { fontSize: "clamp(1.2rem, 3vw, 1.8rem)", fontWeight: 800, margin: "0 0 0.5rem" },
  collegeInfo: { color: "#9ca3af", fontSize: "0.9rem", margin: "0 0 0.75rem" },
  badges: { display: "flex", gap: "8px", flexWrap: "wrap" },
  badge: { padding: "3px 10px", borderRadius: "20px", background: "#0f3460", fontSize: "0.75rem", color: "#fff" },
  applyBtn: {
    marginLeft: "auto", padding: "12px 24px", background: "#e94560",
    border: "none", borderRadius: "10px", color: "#fff", fontWeight: 700, cursor: "pointer", fontSize: "0.95rem"
  },
  statsBar: {
    display: "flex", gap: "2rem", justifyContent: "center", padding: "1.5rem",
    background: "#16213e", borderBottom: "1px solid #0f3460", flexWrap: "wrap"
  },
  stat: { textAlign: "center", display: "flex", flexDirection: "column", gap: "2px", color: "#9ca3af", fontSize: "0.85rem" },
  statVal: { fontSize: "1.3rem", fontWeight: 700, color: "#fff" },
  tabs: { display: "flex", gap: 0, borderBottom: "1px solid #0f3460", padding: "0 2rem", overflowX: "auto" },
  tab: {
    padding: "1rem 1.5rem", background: "transparent", border: "none",
    color: "#9ca3af", cursor: "pointer", fontWeight: 600, borderBottom: "3px solid transparent", fontSize: "0.9rem"
  },
  tabActive: { color: "#e94560", borderBottomColor: "#e94560" },
  content: { maxWidth: 900, margin: "0 auto", padding: "2rem" },
  sectionTitle: { fontSize: "1.3rem", fontWeight: 700, marginBottom: "1rem", color: "#fff" },
  subTitle: { fontSize: "1rem", fontWeight: 600, color: "#9ca3af", margin: "1rem 0 0.5rem" },
  desc: { color: "#d1d5db", lineHeight: 1.7 },
  tagList: { display: "flex", flexWrap: "wrap", gap: "8px" },
  tag: { padding: "4px 12px", borderRadius: "20px", background: "#16213e", border: "1px solid #0f3460", fontSize: "0.85rem", color: "#d1d5db" },
  courseGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "1rem" },
  courseCard: { background: "#16213e", border: "1px solid #0f3460", borderRadius: "10px", padding: "1rem" },
  courseName: { color: "#e94560", fontWeight: 700, margin: "0 0 0.5rem" },
  courseInfo: { color: "#9ca3af", fontSize: "0.85rem", margin: "4px 0" },
  placementCard: { background: "#16213e", border: "1px solid #0f3460", borderRadius: "10px", padding: "1.5rem", marginBottom: "1rem" },
  placementYear: { color: "#fff", fontWeight: 700, margin: "0 0 1rem" },
  placementStats: { display: "flex", gap: "2rem", flexWrap: "wrap", marginBottom: "1rem" },
  pStat: { textAlign: "center" },
  pVal: { fontSize: "1.4rem", fontWeight: 800, color: "#22c55e" },
  pLabel: { fontSize: "0.8rem", color: "#9ca3af" },
  imageGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "1rem" },
  campusImg: { width: "100%", height: 180, objectFit: "cover", borderRadius: "10px" },
  contactCard: { background: "#16213e", border: "1px solid #0f3460", borderRadius: "10px", padding: "1.5rem" },
  contactItem: { color: "#d1d5db", margin: "0.5rem 0" },
  contactLink: { display: "block", color: "#60a5fa", margin: "0.5rem 0" },
  empty: { color: "#9ca3af" },
  floatingApply: {
    position: "fixed", bottom: "1.5rem", right: "1.5rem"
  },
  applyBtnLarge: {
    padding: "14px 28px", background: "#e94560", color: "#fff",
    border: "none", borderRadius: "12px", fontWeight: 700, cursor: "pointer",
    fontSize: "1rem", boxShadow: "0 4px 20px rgba(233, 69, 96, 0.4)"
  }
};

export default CollegeDetail;