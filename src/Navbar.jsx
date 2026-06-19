import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };
  return (
    <nav className="navbar">
      <div className="logo">Shahithyan.dev</div>

      <div
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}

      >
        <span></span>
        <span></span>
        <span></span>
        {menuOpen ? "✕" : "☰"}
      </div>

      <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
        <li><a href="#hero"  onClick={closeMenu}>Home</a></li>
        <li><a href="#about"  onClick={closeMenu}>About</a></li>
        <li><a href="#skills"  onClick={closeMenu}>Skills</a></li>
        <li><a href="#projects"  onClick={closeMenu}>Projects</a></li>
        <li><a href="#contact"  onClick={closeMenu}>Contact</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;