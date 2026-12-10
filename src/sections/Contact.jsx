
import React from "react";
import { motion } from "framer-motion";
import { Mail, Linkedin, Github, Send } from "lucide-react";

function Contact() {
  const contactLinks = [
    {
      icon: <Mail />,
      label: "Email",
      value: "bagulrohit737@gmail.com",
      href: "mailto:bagulrohit737@gmail.com",
    },
    {
      icon: <Linkedin />,
      label: "LinkedIn",
      value: "Connect professionally",
      href: "https://www.linkedin.com/in/rohit-bagul-941749306/",
    },
    {
      icon: <Github />,
      label: "GitHub",
      value: "Explore my projects",
      href: "https://github.com/Rohit-air320",
    },
  ];

  return (
    <section className="contact section" id="contact">
      <div className="container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">LET'S CONNECT</p>
          <h2>Get In Touch</h2>
        </motion.div>

        <motion.div
          className="contact-content"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <div className="contact-intro">
            <h3>Have an opportunity or project in mind?</h3>
            <p>
              I'm always interested in connecting with people,
              exploring opportunities and discussing software development.
              Feel free to reach out!
            </p>
          </div>

          <div className="contact-links">
            {contactLinks.map((item, index) => (
              <motion.a
                className="contact-link"
                href={item.href}
                key={item.label}
                target={item.label === "Email" ? undefined : "_blank"}
                rel={
                  item.label === "Email"
                    ? undefined
                    : "noopener noreferrer"
                }
                initial={{ opacity: 0, x: 25 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
              >
                <span className="contact-icon">{item.icon}</span>

                <span>
                  <strong>{item.label}</strong>
                  <small>{item.value}</small>
                </span>

                <Send size={16} />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;
