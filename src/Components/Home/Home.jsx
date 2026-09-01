import React, { useState, useEffect } from "react";
import { Github, Mail, Linkedin, ArrowRight, Download } from "lucide-react";
import profilePhoto from "../../imports/image.png";

// ── Roles for typewriter — add/remove/reorder freely ──
const ROLES = [
  "Full Stack Developer",
  "MERN Stack Developer",
  "Problem Solver",
  "React Developer",
  "Backend Developer",
];

// ── Stats ──
const STATS = [
  { value: "7+",   label: "Projects"  },
  { value: "6+",   label: "Certs"     },
  { value: "2027", label: "Grad Year" },
];

// ─────────────────────────────────────────────────────
// Internal CSS — all styles live here, easy to edit
// ─────────────────────────────────────────────────────
const styles = `
  .hero {
    background: #0B0B0B;
    min-height: 100vh;
    padding: 100px max(28px, 5vw) 0;
    font-family: 'DM Sans', system-ui, sans-serif;
    color: #EDEAE4;
    box-sizing: border-box;
  }

  /* ── Top bar ── */
  .hero__topbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 0;
    border-bottom: 1px solid #1C1C1C;
    margin-bottom: 0;
  }

  .hero__tag {
    font-family: monospace;
    font-size: 11px;
    letter-spacing: 0.12em;
    color: #4A4A45;
    text-transform: uppercase;
  }

  .hero__status {
    display: flex;
    align-items: center;
    gap: 7px;
    font-family: monospace;
    font-size: 11px;
    letter-spacing: 0.1em;
    color: #CCFF00;
    text-transform: uppercase;
  }

  .hero__dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #CCFF00;
    flex-shrink: 0;
    animation: dotPulse 2s ease-in-out infinite;
  }

  /* ── Name ── */
  .hero__name {
    font-family: 'Sora', 'DM Sans', system-ui, sans-serif;
    font-size: clamp(58px, 11.5vw, 158px);
    font-weight: 900;
    line-height: 0.88;
    letter-spacing: -0.03em;
    margin: 36px 0 0;
    color: #EDEAE4;
  }

  .hero__name span {
    color: #CCFF00;
  }

  /* ── Typewriter row ── */
  .hero__typewriter {
    display: flex;
    align-items: center;
    min-height: 48px;
    padding: 20px 0 12px;
  }

  .hero__typed {
    font-family: monospace;
    font-size: clamp(14px, 1.5vw, 19px);
    color: #EDEAE4;
    letter-spacing: 0.03em;
  }

  .hero__cursor {
    display: inline-block;
    width: 2px;
    height: 1.15em;
    background: #CCFF00;
    margin-left: 3px;
    vertical-align: middle;
    animation: cursorBlink 0.75s step-end infinite;
  }

  /* ── Meta line ── */
  .hero__meta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px 18px;
    padding-bottom: 40px;
  }

  .hero__meta-item {
    font-family: monospace;
    font-size: 11px;
    color: #4A4A45;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  .hero__meta-dot {
    color: #222;
    font-size: 14px;
    line-height: 1;
  }

  /* ── Main grid ── */
  .hero__grid {
    display: grid;
    grid-template-columns: 1.05fr 0.95fr;
    gap: clamp(32px, 6vw, 90px);
    border-top: 1px solid #1C1C1C;
    padding-top: 48px;
    padding-bottom: 60px;
    align-items: start;
  }

  /* ── Bio ── */
  .hero__bio {
    font-size: clamp(15px, 1.35vw, 17px);
    color: #52524D;
    line-height: 1.82;
    margin: 0 0 36px;
    max-width: 500px;
  }

  .hero__bio strong {
    color: #BDBAB5;
    font-weight: 600;
  }

  /* ── Buttons ── */
  .hero__btns {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-bottom: 44px;
  }

  .hero__btn-primary {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 13px 26px;
    font-family: inherit;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    cursor: pointer;
    border: none;
    border-radius: 4px;
    background: #CCFF00;
    color: #0B0B0B;
    text-decoration: none;
    transition: background 0.15s ease, transform 0.1s ease;
  }

  .hero__btn-primary:hover {
    background: #BAF000;
    transform: translateY(-2px);
  }

  .hero__btn-primary:active {
    transform: translateY(0);
  }

  .hero__btn-secondary {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 12px 26px;
    font-family: inherit;
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    cursor: pointer;
    border: 1px solid #1C1C1C;
    border-radius: 4px;
    background: transparent;
    color: #52524D;
    text-decoration: none;
    transition: all 0.15s ease;
  }

  .hero__btn-secondary:hover {
    border-color: #333;
    color: #EDEAE4;
    transform: translateY(-2px);
  }

  /* ── Social links ── */
  .hero__socials {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .hero__social {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 10px 14px;
    border: 1px solid #1C1C1C;
    border-radius: 6px;
    text-decoration: none;
    max-width: 330px;
    transition: all 0.15s ease;
  }

  .hero__social:hover {
    border-color: #2E2E2E;
    background: rgba(255,255,255,0.025);
  }

  .hero__social-icon {
    color: #4A4A45;
    display: flex;
    flex-shrink: 0;
    transition: color 0.15s;
  }

  .hero__social:hover .hero__social-icon {
    color: #CCFF00;
  }

  .hero__social-label {
    font-family: monospace;
    font-size: 10px;
    color: #4A4A45;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    line-height: 1;
  }

  .hero__social-value {
    font-size: 13px;
    color: #4A4A45;
    margin-top: 3px;
    transition: color 0.15s;
  }

  .hero__social:hover .hero__social-value {
    color: #EDEAE4;
  }

  /* ── Photo column ── */
  .hero__photo-col {
    display: flex;
    flex-direction: column;
  }

  .hero__photo-box {
    width: 100%;
    aspect-ratio: 4 / 5;
    background: #111;
    border: 1px solid #1C1C1C;
    border-bottom: none;
    overflow: hidden;
    position: relative;
  }

  .hero__photo-box img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
    display: block;
    filter: grayscale(15%) contrast(1.02);
    transition: filter 0.4s ease;
  }

  .hero__photo-box:hover img {
    filter: grayscale(0%) contrast(1);
  }

  .hero__photo-tag {
    position: absolute;
    bottom: 14px;
    right: 14px;
    background: #CCFF00;
    color: #0B0B0B;
    padding: 5px 11px;
    font-family: monospace;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }

  /* ── Stats ── */
  .hero__stats {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1px;
    background: #1C1C1C;
    border: 1px solid #1C1C1C;
    border-top: none;
  }

  .hero__stat {
    background: #0E0E0E;
    padding: 18px 10px;
    text-align: center;
  }

  .hero__stat-value {
    font-family: 'Sora', system-ui, sans-serif;
    font-size: 24px;
    font-weight: 800;
    color: #EDEAE4;
    line-height: 1;
  }

  .hero__stat-label {
    font-family: monospace;
    font-size: 10px;
    color: #4A4A45;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    margin-top: 5px;
  }

  /* ── Bottom bar ── */
  .hero__bottom {
    border-top: 1px solid #1C1C1C;
    padding: 18px 0;
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 10px;
  }

  /* ── Animations ── */
  @keyframes dotPulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50%       { opacity: 0.3; transform: scale(0.8); }
  }

  @keyframes cursorBlink {
    0%, 100% { opacity: 1; }
    50%       { opacity: 0; }
  }

  /* ── Responsive ── */
  @media (max-width: 900px) {
    .hero__grid {
      grid-template-columns: 1fr;
    }
    .hero__photo-col {
      order: -1;
      max-width: 360px;
    }
  }

  @media (max-width: 500px) {
    .hero__name {
      font-size: 18vw;
    }
    .hero__btns {
      flex-direction: column;
    }
    .hero__btn-primary,
    .hero__btn-secondary {
      justify-content: center;
      width: 100%;
    }
    .hero__social {
      max-width: 100%;
    }
  }
`;

// ─────────────────────────────────────────────────────
// Component
// ─────────────────────────────────────────────────────

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex]  = useState(0);
  const [phase, setPhase]          = useState("typing"); // "typing" | "deleting"

  const currentRole = ROLES[roleIndex];

  // Typewriter engine
  useEffect(() => {
    let timer;

    if (phase === "typing") {
      if (charIndex < currentRole.length) {
        // Type next character
        timer = setTimeout(() => setCharIndex((c) => c + 1), 95);
      } else {
        // Finished typing — pause then start deleting
        timer = setTimeout(() => setPhase("deleting"), 1800);
      }
    } else {
      // Deleting phase
      if (charIndex > 0) {
        // Delete one character
        timer = setTimeout(() => setCharIndex((c) => c - 1), 50);
      } else {
        // Done deleting — move to next role
        setRoleIndex((i) => (i + 1) % ROLES.length);
        timer = setTimeout(() => setPhase("typing"), 350);
      }
    }

    return () => clearTimeout(timer);
  }, [phase, charIndex, currentRole]);

  const displayText = currentRole.slice(0, charIndex);

  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      {/* Inject all CSS */}
      <style>{styles}</style>

      <section id="home" className="hero">

        {/* ── Top bar ── */}
        <div className="hero__topbar">
          <span className="hero__tag">01 / Introduction</span>
          <span className="hero__status">
            <span className="hero__dot" />
            Available for work
          </span>
        </div>

        {/* ── Name ── */}
        <h1 className="hero__name">
          RITESH
          <br />
          <span>DHAKULKAR</span>
        </h1>

        {/* ── Typewriter ── */}
        <div className="hero__typewriter">
          <span className="hero__typed">{displayText}</span>
          <span className="hero__cursor" />
        </div>

        {/* ── Meta ── */}
        <div className="hero__meta">
          <span className="hero__meta-item">Nagpur, India</span>
          <span className="hero__meta-dot">·</span>
          <span className="hero__meta-item">B.Tech '27</span>
          <span className="hero__meta-dot">·</span>
          <span className="hero__meta-item">MERN Stack</span>
        </div>

        {/* ── Main grid ── */}
        <div className="hero__grid">

          {/* Left — text content */}
          <div>
            <p className="hero__bio">
              Aspiring Full-Stack Developer passionate about creating scalable
              web applications, intuitive user experiences, and efficient backend
              systems using the <strong>MERN stack</strong>. Currently pursuing
              B.Tech at <strong>Priyadarshini COE, Nagpur</strong>.
            </p>

            <div className="hero__btns">
              <button
                className="hero__btn-primary"
                onClick={() => scrollTo("contact")}
              >
                Contact Me <ArrowRight size={15} />
              </button>
              <a
                href="/resume.pdf"
                download
                className="hero__btn-secondary"
              >
                <Download size={15} /> Resume
              </a>
            </div>

            <div className="hero__socials">
              {[
                {
                  icon:  <Github size={16} />,
                  label: "GitHub",
                  value: "@riteshdhakulkar",
                  href:  "https://github.com/riteshdhakulkar",
                },
                {
                  icon:  <Mail size={16} />,
                  label: "Email",
                  value: "maqsam1155@gmail.com",
                  href:  "mailto:maqsam1155@gmail.com",
                },
                {
                  icon:  <Linkedin size={16} />,
                  label: "LinkedIn",
                  value: "Ritesh Dhakulkar",
                  href:  "https://linkedin.com/in/riteshdhakulkar",
                },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="hero__social"
                >
                  <span className="hero__social-icon">{s.icon}</span>
                  <span>
                    <div className="hero__social-label">{s.label}</div>
                    <div className="hero__social-value">{s.value}</div>
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Right — photo + stats */}
          <div className="hero__photo-col">
            <div className="hero__photo-box">
              <img src={profilePhoto} alt="Ritesh Dhakulkar" />
              <div className="hero__photo-tag">MERN Dev</div>
            </div>

            <div className="hero__stats">
              {STATS.map((s) => (
                <div key={s.label} className="hero__stat">
                  <div className="hero__stat-value">{s.value}</div>
                  <div className="hero__stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* ── Bottom bar ── */}
        <div className="hero__bottom">
          <span className="hero__tag">© 2024 Ritesh Dhakulkar</span>
          <span className="hero__tag">Priyadarshini COE — Nagpur, India</span>
        </div>

      </section>
    </>
  );
}
