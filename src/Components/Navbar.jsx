import "../Styles/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar-section">
      <h1 className="navbar-title">
        <a href="#home">
          Health <span className="navbar-sign">+</span>
        </a>
      </h1>

      <ul className="navbar-items">
        <li>
          <a href="#home" className="navbar-links">
            Home
          </a>
        </li>
        <li>
          <a href="#services" className="navbar-links">
            Services
          </a>
        </li>
        <li>
          <a href="#about" className="navbar-links">
            About
          </a>
        </li>
        <li>
          <a href="#doctors" className="navbar-links">
            Reviews
          </a>
        </li>
        <li>
          <a href="#doctors" className="navbar-links">
            Doctors
          </a>
        </li>
      </ul>

      <a href="mailto:support@healthplus.com" className="navbar-btn">
        Live Chat now
      </a>
    </nav>
  );
}

export default Navbar;
