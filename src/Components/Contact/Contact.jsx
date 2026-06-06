import "./Contact.css";
import { motion } from "framer-motion";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

import {
  FaEnvelope,
  FaPhoneAlt,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

function Contact() {
  const form = useRef();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .sendForm(
        "service_nqpjxmi",
        "template_n8cugsi",
        form.current,
        "o3nPOhz1ZhykbARgc"
      )
      .then(() => {
        setLoading(false);
        setSuccess(true);
        form.current.reset();
        setTimeout(() => setSuccess(false), 3000);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  return (
    <section id="contact" className="contact">

      {/* HEADER */}
      <motion.div
        className="contact-header"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2>Get In Touch</h2>
        <div className="line"></div>
        <p>
          Interested in collaborating, internships, projects, or opportunities?
          Feel free to connect with me.
        </p>
      </motion.div>

      {/* CARDS */}
      <div className="contact-container">

        <motion.div className="contact-card" whileHover={{ y: -8 }}>
          <FaEnvelope />
          <h3>Email</h3>
          <a href="mailto:riteshdhakulkar1905@gmail.com">
            riteshdhakulkar1905@gmail.com
          </a>
        </motion.div>

        <motion.div className="contact-card" whileHover={{ y: -8 }}>
          <FaPhoneAlt />
          <h3>Phone</h3>
          <a href="tel:+918552035048">+91 8552035048</a>
        </motion.div>

        <motion.div className="contact-card" whileHover={{ y: -8 }}>
          <FaLinkedin />
          <h3>LinkedIn</h3>
          <a href="https://linkedin.com/in/riteshdhakulkar" target="_blank">
            View Profile
          </a>
        </motion.div>

        <motion.div className="contact-card" whileHover={{ y: -8 }}>
          <FaGithub />
          <h3>GitHub</h3>
          <a href="https://github.com/riteshdhakulkar" target="_blank">
            View Repositories
          </a>
        </motion.div>

      </div>

      {/* EMAIL BOX */}
      <motion.div
        className="contact-form"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h3>Quick Message</h3>

        <form ref={form} onSubmit={sendEmail}>

          <input
            type="text"
            name="user_name"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            name="user_email"
            placeholder="Your Email"
            required
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            required
          />

          <button type="submit">
            {loading ? "Sending..." : "Send Message"}
          </button>

          {success && (
            <p className="success">Message sent successfully ✅</p>
          )}

        </form>
      </motion.div>

    </section>
  );
}

export default Contact;