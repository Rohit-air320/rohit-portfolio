
import React, { useEffect, useState } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("home");

  const [isDarkMode, setIsDarkMode] = useState(
    () => localStorage.getItem("portfolio-theme") === "dark"
  );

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

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      isDarkMode ? "dark" : "light"
    );

    localStorage.setItem(
      "portfolio-theme",
      isDarkMode ? "dark" : "light"
    );
  }, [isDarkMode]);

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
              onClick={() => handleNavClick(section)}
            >
              {link.name}
            </a>
          );
        })}
      </nav>

      <div className="header-actions">
        <button
          className="theme-toggle"
          onClick={() => setIsDarkMode(!isDarkMode)}
          aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
          title={isDarkMode ? "Light Mode" : "Dark Mode"}
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
}

export default Header;
