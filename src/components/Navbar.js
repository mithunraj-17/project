import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: "10px", background: "#eee" }}>
      <Link to="/" style={{ margin: "0 10px" }}>Home</Link>
      <Link to="/login" style={{ margin: "0 10px" }}>Login</Link>
      <Link to="/register" style={{ margin: "0 10px" }}>Register</Link>
      <Link to="/admin/dashboard" style={{ margin: "0 10px" }}>Dashboard</Link>
      <Link to="/feedback/submit" style={{ margin: "0 10px" }}>Submit Feedback</Link>
    </nav>
  );
}

export default Navbar;
