import "./About.css";
import { motion } from "framer-motion";

function About() {
  return (
    <section id="about" className="about">

      <motion.div
        className="about-header"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2>About Me</h2>
        <div className="line"></div>
      </motion.div>

      <div className="about-content">

        <motion.div
          className="about-text"
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p>
            Aspiring Full-Stack (MERN) Developer with
            hands-on experience in building scalable and
            user-centric web applications using React.js,
            Node.js, Express.js and MongoDB.
          </p>

          <p>
            I enjoy creating modern web experiences,
            solving real-world problems and continuously
            improving my development skills.
          </p>

          <p>
            Currently pursuing B.Tech in Computer
            Engineering at Priyadarshini College of
            Engineering, Nagpur.
          </p>
        </motion.div>

        <motion.div
          className="about-cards"
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="about-card">
            <h3>2+</h3>
            <p>Projects Completed</p>
          </div>

          <div className="about-card">
            <h3>2</h3>
            <p>Internships</p>
          </div>

          <div className="about-card">
            <h3>6+</h3>
            <p>Certificates</p>
          </div>

          <div className="about-card">
            <h3>2027</h3>
            <p>Graduation</p>
          </div>
        </motion.div>

      </div>

    </section>
  );
}

export default About;