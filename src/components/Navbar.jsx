import { NavLink } from "react-router-dom";
import "../styles/navbar.css";
function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">🎬 MovieApp</h2>
    <div className="nav-links">
      <NavLink
       to="/"
       className={({ isActive }) => (isActive ? "active" : "")}
       >
        Home
       </NavLink>
     <NavLink
      to="/about"
      className={({ isActive }) => (isActive ? "active" : "")}
    >
        About
    </NavLink>
  </div>
  </nav>
  );
}
export default Navbar;