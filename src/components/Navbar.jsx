
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">Mon Application React</h2>

      <ul className="nav-links">
        <li>
          <NavLink to="/" end>
            Accueil
          </NavLink>
        </li>

        <li>
          <NavLink to="/apropos">
            À propos
          </NavLink>
        </li>

        <li>
          <NavLink to="/contact">
            Contact
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
