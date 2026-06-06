import "./Navbar.css";
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar({ theme, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  // 👇 CLOSE MENU ON CLICK
  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">

      {/* Logo */}
      <div className="logo">
        Ritesh<span>.</span>
      </div>

      {/* Nav Links */}
      <ul className={menuOpen ? "nav-links active" : "nav-links"}>

        <li><a href="#hero" onClick={handleLinkClick}>Home</a></li>
        <li><a href="#about" onClick={handleLinkClick}>About</a></li>
        <li><a href="#skills" onClick={handleLinkClick}>Skills</a></li>
        <li><a href="#experience" onClick={handleLinkClick}>Experience</a></li>
        <li><a href="#projects" onClick={handleLinkClick}>Projects</a></li>
        <li><a href="#education" onClick={handleLinkClick}>Education</a></li>
        <li><a href="#contact" onClick={handleLinkClick}>Contact</a></li>

      </ul>

      {/* RIGHT SIDE CONTROLS */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          style={{
            padding: "6px 10px",
            cursor: "pointer",
            borderRadius: "6px",
            border: "1px solid gray"
          }}
        >
          {theme === "dark" ? "🌞 Light" : "🌙 Dark"}
        </button>

        {/* Hamburger */}
        <div
          className="menu-icon"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>

      </div>
    </nav>
  );
}

export default Navbar;