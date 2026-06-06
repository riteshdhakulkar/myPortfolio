import "./Projects.css";
import { useState } from "react";
import { motion } from "framer-motion";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

/* REAL IMAGES */
import nexHome from "../../assets/projects/nexCartify/home.jpg";
import nexProducts from "../../assets/projects/nexCartify/products.jpg";
import nexAdmin from "../../assets/projects/nexCartify/admin.jpg";

import docHome from "../../assets/projects/document-service/home.jpg";
import docServices from "../../assets/projects/document-service/services.jpg";
import docCore from "../../assets/projects/document-service/coreservices.png";

function Projects() {
  const [activeProject, setActiveProject] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const projects = [
    {
      title: "NexCartify",
      description:
        "A full-stack MERN E-Commerce platform featuring authentication, cart management, admin dashboard, product management, order handling, and responsive design.",
      technologies: ["React", "Node.js", "Express", "MongoDB", "JWT"],
      live: "https://nex-cartify-e-commerce.vercel.app",
      github: "https://github.com/riteshdhakulkar",
      admin: "https://nexcartify-admin.vercel.app",
      screenshots: [nexHome, nexProducts, nexAdmin],   // ✅ FIXED
    },
    {
      title: "Online Document Service & Consultancy",
      description:
        "Responsive React-based web application providing online document services and consultancy solutions with optimized performance and seamless user experience.",
      technologies: ["React", "HTML", "CSS", "JavaScript", "Vercel"],
      live: "https://rd-online-services-consultancy.vercel.app/",
      github: "https://github.com/riteshdhakulkar",
      screenshots: [docHome, docServices, docCore],   // ✅ FIXED
    },
  ];

  return (
    <section id="projects" className="projects">

      <motion.div className="projects-header">
        <h2>Projects</h2>
        <div className="line"></div>
        <p>
          A showcase of projects that demonstrate my MERN stack development skills and problem solving abilities.
        </p>
      </motion.div>

      <div className="projects-grid">

        {projects.map((project, index) => (
          <motion.div className="project-card" key={index}>

            <div className="project-top">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </div>

            <div className="tech-stack">
              {project.technologies.map((tech, i) => (
                <span key={i}>{tech}</span>
              ))}
            </div>

            <div className="project-links">

              <a href={project.live} target="_blank" rel="noreferrer">
                <FaExternalLinkAlt /> Live
              </a>

              <a href={project.github} target="_blank" rel="noreferrer">
                <FaGithub /> GitHub
              </a>

              {project.admin && (
                <a href={project.admin} target="_blank" rel="noreferrer">
                  Admin Panel
                </a>
              )}

              <button
                className="preview-btn"
                onClick={() => {
                  setActiveProject(project);
                  setCurrentIndex(0);
                }}
              >
                Preview
              </button>

            </div>

          </motion.div>
        ))}

      </div>

      {/* MODAL */}
      {activeProject && (
        <div className="modal" onClick={() => setActiveProject(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>

            <h2>{activeProject.title}</h2>

            <div className="modal-image">
              <img
                src={activeProject.screenshots[currentIndex]}
                alt="project"
              />
            </div>

            <div className="modal-controls">

              <button
                onClick={() =>
                  setCurrentIndex((prev) =>
                    prev === 0
                      ? activeProject.screenshots.length - 1
                      : prev - 1
                  )
                }
              >
                Prev
              </button>

              <span>
                {currentIndex + 1} / {activeProject.screenshots.length}
              </span>

              <button
                onClick={() =>
                  setCurrentIndex((prev) =>
                    prev === activeProject.screenshots.length - 1
                      ? 0
                      : prev + 1
                  )
                }
              >
                Next
              </button>

            </div>

          </div>
        </div>
      )}

    </section>
  );
}

export default Projects;