import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>IISC Student Dashboard</h2>

      <div className="nav-links">
        <Link to="/home">Home</Link>
        <Link to="/profile">Profile</Link>
        <Link to="/courses">Courses</Link>
        <Link to="/attendance">Attendance</Link>
        <Link to="/results">Results</Link>
        <Link to="/curriculum">Curriculum</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/">Logout</Link>
      </div>
    </nav>
  );
}

export default Navbar;