import "./Certifications.css";

import { motion } from "framer-motion";
import { useState } from "react";
import dataAnalytics from "../../assets/certificates/DataAnalytics_Internship.jpg";
import sample2 from "../../assets/certificates/Sample2.jpg";
import sample3 from "../../assets/certificates/Sample3.jpg";
import sample4 from "../../assets/certificates/Sample4.jpg";
import sample5 from "../../assets/certificates/Sample5.jpg";
import sample6 from "../../assets/certificates/Sample6.jpg";
import sample7 from "../../assets/certificates/Sample7.jpg";

function Certifications() {
  const [selectedCertificate, setSelectedCertificate] =
    useState(null);

  const certifications = [
    {
      title: "Data Analytics Internship",
      issuer: "Eduskills",
      image: dataAnalytics,
    },

    {
      title: "React Native Internship",
      issuer: "Eduskills",
      image: sample2,
    },

    {
      title: "HTML & CSS Certification",
      issuer: "Technical Certification",
      image: sample3,
    },

    {
      title: "Core Java Certification",
      issuer: "Programming Certification",
      image: sample4,
    },

    {
      title: "C Programming Certification",
      issuer: "Programming Certification",
      image: sample5,
    },

    {
      title: "C++ Certification",
      issuer: "Programming Certification",
      image: sample6,
    },

    {
      title: "Mock Parliament Appreciation",
      issuer: "Volunteer Recognition",
      image: sample7,
    },
  ];

  return (
    <section
      id="certifications"
      className="certifications"
    >
      <motion.div
        className="cert-header"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.6,
        }}
      >
        <h2>
          Certifications & Achievements
        </h2>

        <div className="line"></div>

        <p>
          Click on any certificate to
          view it in full size.
        </p>
      </motion.div>

      <div className="cert-grid">
        {certifications.map(
          (cert, index) => (
            <motion.div
              key={index}
              className="cert-card"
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
                delay: index * 0.08,
              }}
              onClick={() =>
                setSelectedCertificate(
                  cert
                )
              }
            >
              <img
                src={cert.image}
                alt={cert.title}
              />

              <div className="cert-info">
                <h3>{cert.title}</h3>

                <h4>{cert.issuer}</h4>

                <span>
                  Click to View
                </span>
              </div>
            </motion.div>
          )
        )}
      </div>

      {selectedCertificate && (
        <div
          className="certificate-modal"
          onClick={() =>
            setSelectedCertificate(
              null
            )
          }
        >
          <div
            className="certificate-content"
            onClick={(e) =>
              e.stopPropagation()
            }
          >
            <button
              className="close-btn"
              onClick={() =>
                setSelectedCertificate(
                  null
                )
              }
            >
              ✕
            </button>

            <img
              src={
                selectedCertificate.image
              }
              alt={
                selectedCertificate.title
              }
            />
          </div>
        </div>
      )}
    </section>
  );
}

export default Certifications;