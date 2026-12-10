
import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("home");

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      let currentSection = "home";

      navLinks.forEach((link) => {
        const section = document.getElementById(link.href.substring(1));

        if (section && section.getBoundingClientRect().top <= 150) {
          currentSection = link.href.substring(1);
        }
      });

      setActiveLink(currentSection);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (section) => {
    setActiveLink(section);
    setMenuOpen(false);
  };

  return (
    <header className="header">
      <a
        href="#home"
        className="logo"
        onClick={() => handleNavClick("home")}
      >
        Rohit<span>.</span>
      </a>

      <nav className={menuOpen ? "nav nav-open" : "nav"}>
        {navLinks.map((link) => {
          const section = link.href.substring(1);

          return (
            <a
              key={link.name}
              href={link.href}
              className={activeLink === section ? "active" : ""}
              aria-current={activeLink === section ? "page" : undefined}
              onClick={() => handleNavClick(section)}
            >
              {link.name}
            </a>
          );
        })}
      </nav>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
    </header>
  );
}

export default Header;
