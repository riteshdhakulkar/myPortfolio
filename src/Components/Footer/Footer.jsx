import "./Footer.css";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">

      <div className="footer-container">

        <h2>
          Ritesh Dhakulkar
        </h2>

        <p>
          Full Stack Developer passionate
          about building scalable and
          user-friendly web applications.
        </p>

        <div className="footer-socials">

          <a
            href="https://github.com/riteshdhakulkar"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com/in/riteshdhakulkar"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin />
          </a>

          <a
            href="mailto:riteshdhakulkar1905@gmail.com"
          >
            <FaEnvelope />
          </a>

        </div>

        <div className="footer-line"></div>

        <p className="copyright">
          © {year} Ritesh Dhakulkar.
          All Rights Reserved.
        </p>

      </div>

    </footer>
  );
}

export default Footer;