import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/navbar";
import Home from "./pages/Home";
import Colleges from "./pages/Colleges";
import CollegeDetail from "./pages/CollegeDetail";
import Match from "./pages/Match";
import Apply from "./pages/Apply";
import Dashboard from "./pages/Dashboard";
import Track from "./pages/Track";
import Admin from "./pages/Admin";
import { Login, Register } from "./pages/auth";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/colleges" element={<Colleges />} />
          <Route path="/colleges/:id" element={<CollegeDetail />} />
          <Route path="/match" element={<Match />} />
          <Route path="/apply/:id" element={<Apply />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/track" element={<Track />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;