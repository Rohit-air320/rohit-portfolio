
import React from "react";
import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";

function Certifications() {
  const certifications = [
    {
      title: "Software Engineering Internship",
      issuer: "Quasify Technologies",
      description: "Practical software engineering experience.",
      link: "",
    },
  ];

  return (
    <section className="certifications section" id="certifications">
      <div className="container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">MILESTONES</p>
          <h2>Certifications & Achievements</h2>
        </motion.div>

        <div className="certifications-grid">
          {certifications.map((certification, index) => (
            <motion.article
              className="certification-card"
              key={certification.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="certification-icon">
                <Award />
              </div>

              <h3>{certification.title}</h3>
              <h4>{certification.issuer}</h4>
              <p>{certification.description}</p>

              {certification.link && (
                <a
                  href={certification.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Certificate <ExternalLink size={16} />
                </a>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certifications;
