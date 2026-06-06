import "./Education.css";
import { motion } from "framer-motion";

function Education() {
  const education = [
    {
      degree: "B.Tech - Computer Engineering",
      institute:
        "Priyadarshini College of Engineering, Nagpur",
      year: "2027 (Pursuing)",
    },

    {
      degree: "Higher Secondary Certificate (HSC)",
      institute:
        "Maharashtra State Board",
      year: "2022",
    },

    {
      degree: "Secondary School Certificate (SSC)",
      institute:
        "Maharashtra State Board",
      year: "2020",
    },
  ];

  return (
    <section
      id="education"
      className="education"
    >
      <motion.div
        className="education-header"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.6,
        }}
      >
        <h2>Education</h2>

        <div className="line"></div>
      </motion.div>

      <div className="education-grid">
        {education.map(
          (item, index) => (
            <motion.div
              key={index}
              className="education-card"
              initial={{
                opacity: 0,
                y: 40,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.4,
                delay: index * 0.1,
              }}
            >
              <span className="year">
                {item.year}
              </span>

              <h3>
                {item.degree}
              </h3>

              <p>
                {item.institute}
              </p>
            </motion.div>
          )
        )}
      </div>
    </section>
  );
}

export default Education;