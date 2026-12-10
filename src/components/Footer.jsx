import React from "react";
import { Github, Linkedin, Mail } from "lucide-react";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <a href="#home" className="logo">
          Rohit<span>.</span>
        </a>

        <p>
          Building useful software and learning something new every day.
        </p>

        <div className="footer-socials">
          <a
            href="https://github.com/Rohit-air320"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <Github />
          </a>

          <a
            href="https://www.linkedin.com/in/rohit-bagul-941749306/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <Linkedin />
          </a>

          <a href="mailto:bagulrohit737@gmail.com" aria-label="Email">
            <Mail />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {currentYear} Rohit Vilas Bagul. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
