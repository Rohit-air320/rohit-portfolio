
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Github, ExternalLink, ChevronDown, ChevronUp } from "lucide-react";
import { projects } from "../data/projects";

function Projects() {
  const [expandedProjects, setExpandedProjects] = useState({});

  const toggleProject = (title) => {
    setExpandedProjects((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

  return (
    <section className="projects section" id="projects">
      <div className="container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">WHAT I'VE BUILT</p>
          <h2>Featured Projects</h2>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, index) => {
            const isExpanded = !!expandedProjects[project.title];

            return (
              <motion.article
                className="project-card"
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
              >
                <div className="project-info">
                  <span className="project-category">
                    {project.category}
                  </span>

                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                  <div className="project-tech">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>

                  {isExpanded && (
                    <motion.div
                      className="project-details"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      transition={{ duration: 0.3 }}
                    >
                      <h4>About the Project</h4>
                      <p>{project.overview}</p>

                      <h4>Key Features</h4>
                      <ul>
                        {project.features?.map((feature) => (
                          <li key={feature}>{feature}</li>
                        ))}
                      </ul>
                    </motion.div>
                  )}

                  <button
                    className="project-more-btn"
                    onClick={() => toggleProject(project.title)}
                    aria-expanded={isExpanded}
                  >
                    {isExpanded ? (
                      <>
                        View Less <ChevronUp size={17} />
                      </>
                    ) : (
                      <>
                        View More <ChevronDown size={17} />
                      </>
                    )}
                  </button>

                  <div className="project-links">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} on GitHub`}
                    >
                      <Github size={18} />
                      GitHub
                    </a>

                    {project.liveLink && (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink size={18} />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Projects;
        