import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.brand}>🎓 CollegeFinder</Link>
      <div style={styles.links}>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/colleges" style={styles.link}>Explore Colleges</Link>
        <Link to="/match" style={styles.link}>Find My Match</Link>
        <Link to="/track" style={styles.link}>Track Application</Link>
        {user ? (
          <>
            {user.role === "admin" && (
              <Link to="/admin" style={styles.link}>Admin Panel</Link>
            )}
            <Link to="/dashboard" style={styles.link}>Dashboard</Link>
            <button onClick={handleLogout} style={styles.btn}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={styles.link}>Login</Link>
            <Link to="/register" style={styles.btnLink}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "0 2rem", height: "64px", background: "#1a1a2e",
    position: "sticky", top: 0, zIndex: 100, boxShadow: "0 2px 10px rgba(0,0,0,0.3)"
  },
  brand: {
    color: "#e94560", fontWeight: 700, fontSize: "1.4rem",
    textDecoration: "none", letterSpacing: "-0.5px"
  },
  links: { display: "flex", alignItems: "center", gap: "1.5rem" },
  link: { color: "#ccc", textDecoration: "none", fontSize: "0.9rem", transition: "color 0.2s" },
  btn: {
    background: "transparent", border: "1px solid #e94560", color: "#e94560",
    padding: "6px 14px", borderRadius: "6px", cursor: "pointer", fontSize: "0.9rem"
  },
  btnLink: {
    background: "#e94560", color: "#fff", padding: "6px 14px",
    borderRadius: "6px", textDecoration: "none", fontSize: "0.9rem"
  }
};

export default Navbar;