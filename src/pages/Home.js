import React from "react";
import { Link } from "react-router-dom";
import "./Home.css"; // Import the CSS file

function Home() {
  return (
    <div className="home-container">
      {/* Top Navbar */}
      <nav className="navbar">
        <div className="navbar-logo">FMS</div>
        <div className="navbar-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/login" className="nav-link">Login</Link>
          <Link to="/register" className="nav-link">Register</Link>
        </div>
      </nav>

      {/* Main Home Content */}
      <div className="home-content">
        <h1>Welcome to the Feedback Management System</h1>
        <p>Select an option below:</p>

        <div className="home-sections">
          <Link to="/feedback/submit" className="home-card">
            <h2>Submit Feedback</h2>
            <p>Provide your feedback about our services.</p>
          </Link>

          <Link to="/admin/dashboard" className="home-card">
            <h2>Dashboard</h2>
            <p>View and manage all feedback as an admin.</p>
          </Link>

          <Link to="/audit-logs" className="home-card">
            <h2>Audit Logs</h2>
            <p>Check the system audit logs.</p>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;
