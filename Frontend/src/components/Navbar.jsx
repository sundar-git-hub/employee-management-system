import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        <h1>SP Private Solutions</h1>
        <p>Enterprise Employee Management System</p>
      </div>

      <div className="nav-links">
        <NavLink to="/">🏠 Dashboard</NavLink>
        <NavLink to="/employees">🧑‍💼 Employees</NavLink>
        <NavLink to="/analytics">📊 Analytics</NavLink>
        <NavLink to="/reports">📄 Reports</NavLink>
      </div>

    </nav>
  );
}

export default Navbar;