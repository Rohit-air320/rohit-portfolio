
import React from "react";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";

function Experience() {
  return (
    <section className="experience section" id="experience">
      <div className="container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">MY JOURNEY</p>
          <h2>Experience & Education</h2>
        </motion.div>

        <div className="timeline">
          <motion.article
            className="timeline-item"
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <div className="timeline-icon">
              <Briefcase />
            </div>

            <div className="timeline-content">
              <span className="timeline-date">Internship</span>
              <h3>Software Engineering Intern</h3>
              <h4>Cognifyz Technologies (Remote)</h4>
              <p>
                Gained practical software engineering experience and
                worked on development tasks in a professional environment.
              </p>
            </div>
          </motion.article>

          <motion.article
            className="timeline-item"
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="timeline-icon">
              <GraduationCap />
            </div>

            <div className="timeline-content">
              <span className="timeline-date">2025 – 2028</span>
              <h3>Bachelor of Engineering</h3>
              <h4>Information Technology</h4>
              <p>
                Datta Meghe College of Engineering, Airoli.
              </p>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}

export default Experience;
