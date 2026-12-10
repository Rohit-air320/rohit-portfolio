import React from "react";
import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Download } from "lucide-react";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <motion.p
          className="hero-label"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          HELLO, I'M
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          Rohit Vilas Bagul
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          Software Developer
        </motion.h2>

        <motion.p
          className="hero-description"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          I build practical software solutions using Java, React,
          Spring Boot and modern technologies. I enjoy solving
          problems and continuously improving my skills.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          <a href="#projects" className="btn btn-primary">
            Explore My Work
          </a>

          <a
            href="/assets/Rohit_Bagul_Resume.pdf"
            className="btn btn-outline"
            download
          >
            <Download size={18} />
            Download Resume
          </a>
        </motion.div>

        <div className="hero-socials">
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
        </div>
      </div>

      <a href="#about" className="scroll-down" aria-label="Scroll to About">
        <ArrowDown />
      </a>
    </section>
  );
}

export default Hero;
