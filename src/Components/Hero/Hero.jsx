import "./Hero.css";

import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import profile from "../../assets/profile.jpeg";


import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

// import { personal } from "../../data/portfolioData";
import {personal} from "../data/portfolioData";

function Hero() {
  return (
    <section id="hero" className="hero">

      <div className="hero-container">

        {/* LEFT */}

        <motion.div
          className="hero-left"
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >

          <p className="hero-greeting">
            Hello, I'm
          </p>

          <h1>
            {personal.name}
          </h1>

          <div className="hero-role">

            <TypeAnimation
              sequence={[
                "MERN Stack Developer",
                2000,

                "React Developer",
                2000,

                "Backend Developer",
                2000,

                "Problem Solver",
                2000,
              ]}
              speed={40}
              repeat={Infinity}
            />

          </div>

          <p className="hero-description">

            Aspiring Full-Stack Developer passionate
            about creating scalable web applications,
            intuitive user experiences, and efficient
            backend systems using the MERN stack.

          </p>

          <div className="hero-buttons">

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="btn primary-btn"
            >
              Download Resume
            </a>

            <a
              href="#projects"
              className="btn secondary-btn"
            >
              View Projects
            </a>

          </div>

          <div className="hero-socials">

            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub />
            </a>

            <a
              href={personal.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
            </a>

            <a
              href={`mailto:${personal.email}`}
            >
              <FaEnvelope />
            </a>

          </div>

        </motion.div>

        {/* RIGHT */}

        <motion.div
          className="hero-right"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >

          <div className="profile-circle">

            <img
              src={profile}
              alt="profile"
            />

          </div>

        </motion.div>

      </div>

      {/* STATS */}

      <div className="hero-stats">

        <div className="stat-card">
          <h2>2+</h2>
          <p>Projects</p>
        </div>

        <div className="stat-card">
          <h2>2</h2>
          <p>Internships</p>
        </div>

        <div className="stat-card">
          <h2>6+</h2>
          <p>Certificates</p>
        </div>

        <div className="stat-card">
          <h2>2027</h2>
          <p>Graduation</p>
        </div>

      </div>

    </section>
  );
}

export default Hero;