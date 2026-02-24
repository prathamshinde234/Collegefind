import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";

const statusColors = { pending: "#fbbf24", under_review: "#60a5fa", accepted: "#22c55e", rejected: "#ef4444", waitlisted: "#a855f7" };

const Admin = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState("applications");
  const [applications, setApplications] = useState([]);
  const [colleges, setColleges] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showAddCollege, setShowAddCollege] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const emptyCollege = { name: "", location: "", state: "", type: "Private", category: "Engineering", eligibleFor: [], minPercentage: 50, description: "", fees: "", established: "", rating: 0, featured: false };
  const [collegeForm, setCollegeForm] = useState(emptyCollege);

  useEffect(() => {
    if (!user || user.role !== "admin") {
      navigate("/");
      return;
    }

    const loadData = async () => {
      setLoading(true);
      try {
        const [appRes, colRes] = await Promise.all([
          API.get("/applications"),
          API.get("/colleges?limit=100"),
        ]);
        setApplications(appRes.data.applications);
        setColleges(colRes.data.colleges);
      } catch (err) {
        console.error("Failed to load admin data:", err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [user, navigate, refreshKey]);

  const reload = () => setRefreshKey((k) => k + 1);

  const updateStatus = async (id, status) => {
    await API.put(`/applications/${id}/status`, { status });
    reload();
  };

  const addCollege = async (e) => {
    e.preventDefault();
    try {
      await API.post("/colleges", {
        ...collegeForm,
        fees: Number(collegeForm.fees),
        established: Number(collegeForm.established),
      });
      alert("College added!");
      setCollegeForm(emptyCollege);
      setShowAddCollege(false);
      reload();
    } catch (err) {
      alert(err.response?.data?.message || "Error adding college");
    }
  };

  const deleteCollege = async (id) => {
    if (!window.confirm("Delete this college?")) return;
    await API.delete(`/colleges/${id}`);
    reload();
  };

  const setField = (k, v) => setCollegeForm((f) => ({ ...f, [k]: v }));

  const toggleEligible = (val) => {
    setCollegeForm((f) => ({
      ...f,
      eligibleFor: f.eligibleFor.includes(val)
        ? f.eligibleFor.filter((x) => x !== val)
        : [...f.eligibleFor, val],
    }));
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.title}>⚙️ Admin Panel</h1>

        <div style={styles.tabs}>
          {["applications", "colleges"].map((t) => (
            <button key={t} style={{ ...styles.tab, ...(tab === t ? styles.tabActive : {}) }} onClick={() => setTab(t)}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        {tab === "applications" && (
          <div>
            <h2 style={styles.sectionTitle}>All Applications ({applications.length})</h2>
            {loading ? <p style={{ color: "#9ca3af" }}>Loading...</p> : (
              <div style={styles.tableWrap}>
                <table style={styles.table}>
                  <thead>
                    <tr>
                      {["Student", "College", "Course", "Level", "%", "Status", "Action"].map((h) => (
                        <th key={h} style={styles.th}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {applications.map((app) => (
                      <tr key={app._id} style={styles.tr}>
                        <td style={styles.td}>
                          <div style={{ fontWeight: 600 }}>{app.studentName}</div>
                          <div style={{ color: "#9ca3af", fontSize: "0.8rem" }}>{app.studentEmail}</div>
                        </td>
                        <td style={styles.td}>{app.college?.name}</td>
                        <td style={styles.td}>{app.courseApplied}</td>
                        <td style={styles.td}>{app.educationLevel}</td>
                        <td style={styles.td}>{app.percentage}%</td>
                        <td style={styles.td}>
                          <span style={{ ...styles.badge, color: statusColors[app.status], border: `1px solid ${statusColors[app.status]}` }}>
                            {app.status.replace("_", " ")}
                          </span>
                        </td>
                        <td style={styles.td}>
                          <select style={styles.statusSelect} value={app.status} onChange={(e) => updateStatus(app._id, e.target.value)}>
                            <option value="pending">Pending</option>
                            <option value="under_review">Under Review</option>
                            <option value="accepted">Accept</option>
                            <option value="rejected">Reject</option>
                            <option value="waitlisted">Waitlist</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {tab === "colleges" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
              <h2 style={styles.sectionTitle}>Colleges ({colleges.length})</h2>
              <button style={styles.addBtn} onClick={() => setShowAddCollege((v) => !v)}>
                {showAddCollege ? "Cancel" : "+ Add College"}
              </button>
            </div>

            {showAddCollege && (
              <form onSubmit={addCollege} style={styles.collegeForm}>
                <h3 style={{ color: "#e94560", marginBottom: "1rem" }}>Add New College</h3>
                <div style={styles.formGrid}>
                  {[["name","College Name *"],["location","City *"],["state","State *"],["established","Year Established"],["fees","Annual Fees (₹)"],["rating","Rating (0-5)"]].map(([k, label]) => (
                    <div key={k} style={styles.field}>
                      <label style={styles.label}>{label}</label>
                      <input style={styles.input} value={collegeForm[k]} onChange={(e) => setField(k, e.target.value)} required={label.includes("*")} />
                    </div>
                  ))}
                  {[["type",["Government","Private","Deemed"]],["category",["Engineering","Medical","Arts","Commerce","Science","Management","Law","Other"]]].map(([k, opts]) => (
                    <div key={k} style={styles.field}>
                      <label style={styles.label}>{k.charAt(0).toUpperCase() + k.slice(1)}</label>
                      <select style={styles.select} value={collegeForm[k]} onChange={(e) => setField(k, e.target.value)}>
                        {opts.map((o) => <option key={o} value={o}>{o}</option>)}
                      </select>
                    </div>
                  ))}
                  <div style={styles.field}>
                    <label style={styles.label}>Min Percentage</label>
                    <input style={styles.input} type="number" value={collegeForm.minPercentage} onChange={(e) => setField("minPercentage", e.target.value)} />
                  </div>
                </div>
                <div style={{ marginBottom: "1rem" }}>
                  <label style={styles.label}>Eligible For</label>
                  <div style={{ display: "flex", gap: "1rem", marginTop: "6px" }}>
                    {["10th", "12th", "degree"].map((lvl) => (
                      <label key={lvl} style={{ color: "#d1d5db", display: "flex", alignItems: "center", gap: "6px", cursor: "pointer" }}>
                        <input type="checkbox" checked={collegeForm.eligibleFor.includes(lvl)} onChange={() => toggleEligible(lvl)} />
                        {lvl}
                      </label>
                    ))}
                  </div>
                </div>
                <div style={styles.field}>
                  <label style={styles.label}>Description</label>
                  <textarea style={{ ...styles.input, minHeight: 80, resize: "vertical" }} value={collegeForm.description} onChange={(e) => setField("description", e.target.value)} />
                </div>
                <label style={{ color: "#d1d5db", display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", marginBottom: "1rem" }}>
                  <input type="checkbox" checked={collegeForm.featured} onChange={(e) => setField("featured", e.target.checked)} />
                  Featured college
                </label>
                <button type="submit" style={styles.addBtn}>Add College</button>
              </form>
            )}

            <div style={styles.collegeList}>
              {colleges.map((c) => (
                <div key={c._id} style={styles.collegeRow}>
                  <div>
                    <strong style={{ color: "#fff" }}>{c.name}</strong>
                    <span style={{ color: "#9ca3af", fontSize: "0.85rem", marginLeft: "1rem" }}>
                      {c.location}, {c.state} · {c.type} · {c.category}
                    </span>
                  </div>
                  <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                    {c.featured && <span style={{ color: "#fbbf24", fontSize: "0.8rem" }}>⭐ Featured</span>}
                    <button style={styles.delBtn} onClick={() => deleteCollege(c._id)}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  page: { background: "#0a0a1a", minHeight: "100vh", color: "#fff", padding: "2rem" },
  container: { maxWidth: 1100, margin: "0 auto" },
  title: { fontSize: "1.8rem", fontWeight: 800, marginBottom: "1.5rem" },
  tabs: { display: "flex", gap: 0, borderBottom: "1px solid #0f3460", marginBottom: "2rem" },
  tab: { padding: "10px 24px", background: "transparent", border: "none", color: "#9ca3af", cursor: "pointer", fontWeight: 600, borderBottom: "3px solid transparent" },
  tabActive: { color: "#e94560", borderBottomColor: "#e94560" },
  sectionTitle: { fontSize: "1.2rem", fontWeight: 700, margin: 0 },
  tableWrap: { overflowX: "auto" },
  table: { width: "100%", borderCollapse: "collapse" },
  th: { textAlign: "left", padding: "10px 12px", color: "#9ca3af", fontSize: "0.8rem", fontWeight: 600, borderBottom: "1px solid #0f3460" },
  tr: { borderBottom: "1px solid #0f3460" },
  td: { padding: "12px", fontSize: "0.85rem", color: "#d1d5db", verticalAlign: "middle" },
  badge: { padding: "3px 10px", borderRadius: "20px", fontSize: "0.75rem", fontWeight: 600 },
  statusSelect: { padding: "6px 10px", background: "#0f3460", border: "1px solid #1a3a6e", borderRadius: "6px", color: "#fff", fontSize: "0.8rem", cursor: "pointer" },
  addBtn: { padding: "10px 20px", background: "#e94560", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: 700 },
  collegeForm: { background: "#16213e", border: "1px solid #0f3460", borderRadius: "12px", padding: "1.5rem", marginBottom: "2rem" },
  formGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "1rem", marginBottom: "1rem" },
  field: { display: "flex", flexDirection: "column", gap: "6px" },
  label: { color: "#9ca3af", fontSize: "0.8rem", fontWeight: 600 },
  input: { padding: "8px 12px", background: "#0f3460", border: "1px solid #1a3a6e", borderRadius: "6px", color: "#fff", fontSize: "0.85rem", outline: "none" },
  select: { padding: "8px 12px", background: "#0f3460", border: "1px solid #1a3a6e", borderRadius: "6px", color: "#fff", fontSize: "0.85rem", outline: "none" },
  collegeList: { display: "flex", flexDirection: "column", gap: "0.5rem" },
  collegeRow: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 16px", background: "#16213e", borderRadius: "8px", border: "1px solid #0f3460" },
  delBtn: { padding: "5px 12px", background: "transparent", border: "1px solid #ef4444", color: "#ef4444", borderRadius: "6px", cursor: "pointer", fontSize: "0.8rem" },
};

export default Admin;