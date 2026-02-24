import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";

export const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const { data } = await API.post("/users/login", form);
      login(data);
      navigate(data.role === "admin" ? "/admin" : "/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Welcome Back 👋</h2>
        <p style={styles.sub}>Login to track your applications</p>
        <form onSubmit={handleSubmit}>
          <div style={styles.field}>
            <label style={styles.label}>Email</label>
            <input style={styles.input} type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required />
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Password</label>
            <input style={styles.input} type="password" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} required />
          </div>
          {error && <div style={styles.error}>{error}</div>}
          <button type="submit" style={styles.btn}>Login</button>
        </form>
        <p style={styles.footer}>
          Don't have an account? <Link to="/register" style={styles.link}>Register</Link>
        </p>
        <p style={styles.footer}>
          Applied as guest? <Link to="/track" style={styles.link}>Track Application</Link>
        </p>
      </div>
    </div>
  );
};

export const Register = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "", phone: "", educationLevel: "12th", percentage: "" });
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const { data } = await API.post("/users/register", form);
      login(data);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Create Account 🎓</h2>
        <p style={styles.sub}>Join to apply and track your college journey</p>
        <form onSubmit={handleSubmit}>
          <div style={styles.grid}>
            <div style={styles.field}>
              <label style={styles.label}>Full Name *</label>
              <input style={styles.input} value={form.name} onChange={e => set("name", e.target.value)} required />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Email *</label>
              <input style={styles.input} type="email" value={form.email} onChange={e => set("email", e.target.value)} required />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Password *</label>
              <input style={styles.input} type="password" value={form.password} onChange={e => set("password", e.target.value)} required />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Phone</label>
              <input style={styles.input} value={form.phone} onChange={e => set("phone", e.target.value)} />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Education Level</label>
              <select style={styles.select} value={form.educationLevel} onChange={e => set("educationLevel", e.target.value)}>
                <option value="10th">10th Pass</option>
                <option value="12th">12th Pass</option>
                <option value="degree">Degree Pass</option>
              </select>
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Percentage / CGPA</label>
              <input style={styles.input} type="number" value={form.percentage} onChange={e => set("percentage", e.target.value)} />
            </div>
          </div>
          {error && <div style={styles.error}>{error}</div>}
          <button type="submit" style={styles.btn}>Create Account</button>
        </form>
        <p style={styles.footer}>
          Already have an account? <Link to="/login" style={styles.link}>Login</Link>
        </p>
      </div>
    </div>
  );
};

const styles = {
  page: { background: "#0a0a1a", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem" },
  card: { width: "100%", maxWidth: 500, background: "#16213e", border: "1px solid #0f3460", borderRadius: "16px", padding: "2.5rem" },
  title: { fontSize: "1.6rem", fontWeight: 800, color: "#fff", margin: "0 0 0.5rem" },
  sub: { color: "#9ca3af", marginBottom: "1.5rem" },
  grid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" },
  field: { display: "flex", flexDirection: "column", gap: "6px", marginBottom: "1rem" },
  label: { color: "#9ca3af", fontSize: "0.85rem", fontWeight: 600 },
  input: { padding: "10px 14px", background: "#0f3460", border: "1px solid #1a3a6e", borderRadius: "8px", color: "#fff", fontSize: "0.95rem", outline: "none" },
  select: { padding: "10px 14px", background: "#0f3460", border: "1px solid #1a3a6e", borderRadius: "8px", color: "#fff", fontSize: "0.95rem", outline: "none" },
  error: { background: "#450a0a", border: "1px solid #dc2626", borderRadius: "8px", padding: "10px 14px", color: "#fca5a5", marginBottom: "1rem" },
  btn: { width: "100%", padding: "12px", background: "#e94560", color: "#fff", border: "none", borderRadius: "8px", fontWeight: 700, fontSize: "1rem", cursor: "pointer" },
  footer: { textAlign: "center", color: "#9ca3af", fontSize: "0.9rem", marginTop: "1rem" },
  link: { color: "#e94560", textDecoration: "none", fontWeight: 600 }
};