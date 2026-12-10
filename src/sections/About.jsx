
import React from "react";
import { motion } from "framer-motion";
import { Code2, GraduationCap, Lightbulb } from "lucide-react";

function About() {
  const highlights = [
    {
      icon: <GraduationCap />,
      title: "Education",
      description: "BE Information Technology",
    },
    {
      icon: <Code2 />,
      title: "Development",
      description: "Java, React & Spring Boot",
    },
    {
      icon: <Lightbulb />,
      title: "Interests",
      description: "Problem Solving & Software Development",
    },
  ];

  const reveal = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="about section" id="about">
      <div className="container">
        <motion.div
          className="section-heading"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">GET TO KNOW ME</p>
          <h2>About Me</h2>
        </motion.div>

        <div className="about-content">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <h3>Turning ideas into practical software solutions.</h3>

            <p>
              I'm a third-year Information Technology engineering student
              at Datta Meghe College of Engineering, Airoli.
            </p>

            <p>
              I'm interested in software development and enjoy building
              applications using Java, Spring Boot, React and MySQL.
              I also enjoy learning new technologies and improving my
              problem-solving skills.
            </p>

            <p>
              My goal is to grow as a Software Developer by working on
              meaningful projects and gaining real-world experience.
            </p>
          </motion.div>

          <motion.div
            className="about-highlights"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            {highlights.map((item) => (
              <div className="highlight-card" key={item.title}>
                <div className="highlight-icon">{item.icon}</div>
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;
