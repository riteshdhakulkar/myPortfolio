import "./Experience.css";
import { motion } from "framer-motion";

function Experience() {
  const experiences = [
    {
      role: "Membership Chair",
      organization: "ACM Student Chapter, PCE",
      duration: "2025 - 2026",
      description:
        "Leading membership engagement initiatives, coordinating events, and fostering collaboration among students interested in technology and innovation.",
    },

    {
      role: "Event Manager",
      organization: "SCOOP PCE",
      duration: "2025 - Present",
      description:
        "Managed planning and execution of technical and cultural events while coordinating teams and ensuring smooth event operations.",
    },

    {
      role: "Secretary",
      organization: "Literary Club, PCE",
      duration: "2025 - Present",
      description:
        "Handled organizational responsibilities, communication, event documentation, and student engagement activities.",
    },
  ];

  return (
    <section id="experience" className="experience">

      <motion.div
        className="experience-header"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2>Leadership & Experience</h2>
        <div className="line"></div>
      </motion.div>

      <div className="timeline">

        {experiences.map((item, index) => (
          <motion.div
            className="timeline-item"
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: index * 0.15,
            }}
          >

            <div className="timeline-dot"></div>

            <div className="timeline-content">

              <span className="duration">
                {item.duration}
              </span>

              <h3>{item.role}</h3>

              <h4>{item.organization}</h4>

              <p>{item.description}</p>

            </div>

          </motion.div>
        ))}

      </div>

    </section>
  );
}

export default Experience;