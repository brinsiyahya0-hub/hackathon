import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Pollution from "./pages/Pollution";
import Health from "./pages/Health";
import Water from "./pages/Water";
import Reports from "./pages/Reports";
import Layout from "./Layout";
import Footer from "./Footer";

export default function App() {
  return (
    <Router>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/">
            Gabès Eco Health
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/">Home</Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/pollution">Pollution Info</Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/health">Health Risks</Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/water">Water Safety</Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/reports">Citizen Reports</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Spacing under navbar */}
      <div style={{ height: "40px" }}></div>

      {/* Page Layout Wrapper */}
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pollution" element={<Pollution />} />
          <Route path="/health" element={<Health />} />
          <Route path="/water" element={<Water />} />
          <Route path="/reports" element={<Reports />} />
        </Routes>
      </Layout>
      
      <Footer />
    </Router>
  );
}
