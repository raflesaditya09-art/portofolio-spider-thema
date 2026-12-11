import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#project", label: "Project" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [activeLink, setActiveLink] = useState("#home");
  const [isOpen, setIsOpen] = useState(false);
  const { user, isAdmin } = useAuth();

  const handleNavClick = (href) => {
    setActiveLink(href);
    setIsOpen(false);
  };

  return (
    <header className="header-top">
      <div className="header-left">
        <span>Web Designer</span>
        <span>UI/UX Creator</span>
      </div>

      <nav className={`navbar-nav${isOpen ? " open" : ""}`}>
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={`nav-link${activeLink === link.href ? " active" : ""}`}
            onClick={() => handleNavClick(link.href)}
          >
            {link.label}
          </a>
        ))}
        <Link to={isAdmin ? "/admin" : "/login"} className="nav-link" onClick={() => setIsOpen(false)}>
          {isAdmin ? "Admin" : user ? "Akun" : "Login"}
        </Link>
      </nav>

      <div className="header-right">
        <span className="dot-red"></span> Available for Freelance
      </div>

      <button
        className={`nav-toggle${isOpen ? " active" : ""}`}
        aria-label="Toggle menu"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </header>
  );
}
