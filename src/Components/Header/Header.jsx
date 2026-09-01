import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = ["Home", "About", "Skills", "Projects", "Experience", "Contact"];

export default function Header() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // Track scroll for background opacity
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // Highlight nav item based on visible section
    const sections = NAV_ITEMS.map((n) =>
      document.getElementById(n.toLowerCase())
    ).filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (section) => {
    document.getElementById(section.toLowerCase())?.scrollIntoView({
      behavior: "smooth",
    });
    setMenuOpen(false);
  };

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        padding: "16px 16px 0",
      }}
    >
      {/* ── Main navbar bar ── */}
      <div
        style={{
          maxWidth: "1152px",
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: scrolled
            ? "rgba(13, 22, 39, 0.85)"
            : "rgba(13, 22, 39, 0.6)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: "16px",
          padding: "12px 20px",
          boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
          transition: "background 0.3s ease",
        }}
      >
        {/* Logo */}
        <button
          onClick={() => scrollTo("home")}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            fontFamily: "'Sora', sans-serif",
            fontWeight: 700,
            fontSize: "18px",
            letterSpacing: "-0.02em",
            color: "#E2E8F4",
            display: "flex",
            alignItems: "center",
            gap: "1px",
          }}
        >
          <span style={{ color: "#7B35ED" }}>R</span>
          itesh
          <span style={{ color: "rgba(226,232,244,0.4)" }}>.</span>
        </button>

        {/* Desktop nav links */}
        <nav
          style={{
            display: "flex",
            gap: "4px",
          }}
          className="desktop-nav"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.toLowerCase();
            return (
              <button
                key={item}
                onClick={() => scrollTo(item)}
                style={{
                  background: isActive
                    ? "#7B35ED"
                    : "transparent",
                  border: "none",
                  borderRadius: "10px",
                  padding: "8px 16px",
                  cursor: "pointer",
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 500,
                  fontSize: "14px",
                  color: isActive ? "#ffffff" : "rgba(226,232,244,0.6)",
                  boxShadow: isActive
                    ? "0 4px 14px rgba(123,53,237,0.35)"
                    : "none",
                  transition: "all 0.15s ease",
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.background =
                      "rgba(255,255,255,0.07)";
                    e.currentTarget.style.color = "#E2E8F4";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.color =
                      "rgba(226,232,244,0.6)";
                  }
                }}
              >
                {item}
              </button>
            );
          })}
        </nav>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="mobile-menu-btn"
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "rgba(226,232,244,0.7)",
            padding: "8px",
            display: "none", // controlled via CSS media query below
          }}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* ── Mobile dropdown ── */}
      {menuOpen && (
        <div
          style={{
            maxWidth: "1152px",
            margin: "8px auto 0",
            background: "rgba(13, 22, 39, 0.97)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "16px",
            padding: "12px",
            display: "flex",
            flexDirection: "column",
            gap: "4px",
          }}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.toLowerCase();
            return (
              <button
                key={item}
                onClick={() => scrollTo(item)}
                style={{
                  background: isActive ? "#7B35ED" : "transparent",
                  border: "none",
                  borderRadius: "10px",
                  padding: "12px 16px",
                  cursor: "pointer",
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 500,
                  fontSize: "14px",
                  color: isActive ? "#ffffff" : "rgba(226,232,244,0.6)",
                  textAlign: "left",
                  width: "100%",
                  transition: "all 0.15s ease",
                }}
              >
                {item}
              </button>
            );
          })}
        </div>
      )}

      {/* ── Responsive styles ── */}
      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </header>
  );
}