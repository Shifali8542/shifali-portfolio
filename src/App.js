import { useState, useEffect, useRef } from "react";

// ============================================================
// EDITABLE LINKS - Change these whenever you want!
// ============================================================
const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/in/shifali-gupta-sg/",
  github: "https://github.com/shifali-gupta", // <-- Edit your GitHub URL here
  email: "shifali8542@gmail.com", // <-- Edit your email here
};

// ============================================================
// Profile Image (base64 placeholder — replace with your own)
// ============================================================
const PROFILE_IMAGE = "/mnt/user-data/uploads/shared_image.jpeg";

// ============================================================
// Custom Hook: Intersection Observer for scroll reveal
// ============================================================
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, isVisible];
}

function AnimatedSection({ children, className = "", delay = 0 }) {
  const [ref, isVisible] = useInView(0.1);
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(40px)",
        transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

// ============================================================
// Glassmorphism Card Component
// ============================================================
function GlassCard({ children, className = "", hover = true }) {
  return (
    <div
      className={`relative rounded-2xl border border-white/10 p-6 ${hover ? "glass-card-hover" : ""} ${className}`}
      style={{
        background: "rgba(15, 23, 42, 0.6)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
      }}
    >
      {children}
    </div>
  );
}

// ============================================================
// Section Title Component
// ============================================================
function SectionTitle({ children, subtitle }) {
  return (
    <div className="text-center mb-16">
      <h2
        style={{
          fontFamily: "'Outfit', sans-serif",
          fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
          fontWeight: 700,
          background: "linear-gradient(135deg, #06b6d4, #818cf8)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          letterSpacing: "-0.02em",
        }}
      >
        {children}
      </h2>
      {subtitle && (
        <p style={{ color: "#94a3b8", marginTop: "0.5rem", fontSize: "1rem", fontFamily: "'DM Sans', sans-serif" }}>
          {subtitle}
        </p>
      )}
      <div
        style={{
          width: "60px",
          height: "3px",
          background: "linear-gradient(90deg, #06b6d4, #818cf8)",
          borderRadius: "2px",
          margin: "1rem auto 0",
        }}
      />
    </div>
  );
}

// ============================================================
// Navbar
// ============================================================
function Navbar({ activeSection }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = ["Home", "About", "Skills", "Experience", "Projects", "Education", "Contact"];

  const scrollTo = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: scrolled ? "0.6rem 0" : "1rem 0",
        background: scrolled ? "rgba(2, 6, 23, 0.9)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(6, 182, 212, 0.1)" : "none",
        transition: "all 0.3s ease",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <a
          href="#home"
          onClick={(e) => { e.preventDefault(); scrollTo("home"); }}
          style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: "1.5rem",
            fontWeight: 700,
            background: "linear-gradient(135deg, #06b6d4, #818cf8)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textDecoration: "none",
            letterSpacing: "-0.03em",
          }}
        >
          {}
        </a>

        {/* Desktop Nav */}
        <div style={{ display: "flex", gap: "2rem", alignItems: "center" }} className="nav-desktop">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={(e) => { e.preventDefault(); scrollTo(item); }}
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.9rem",
                color: activeSection === item.toLowerCase() ? "#06b6d4" : "#94a3b8",
                textDecoration: "none",
                transition: "color 0.3s ease",
                fontWeight: activeSection === item.toLowerCase() ? 600 : 400,
                letterSpacing: "0.02em",
              }}
              onMouseEnter={(e) => (e.target.style.color = "#06b6d4")}
              onMouseLeave={(e) => (e.target.style.color = activeSection === item.toLowerCase() ? "#06b6d4" : "#94a3b8")}
            >
              {item}
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button
          className="nav-mobile-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{
            background: "none",
            border: "none",
            color: "#06b6d4",
            fontSize: "1.5rem",
            cursor: "pointer",
            display: "none",
            padding: "0.5rem",
          }}
        >
          {mobileOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            background: "rgba(2, 6, 23, 0.98)",
            backdropFilter: "blur(20px)",
            padding: "1.5rem",
            borderBottom: "1px solid rgba(6, 182, 212, 0.15)",
          }}
          className="nav-mobile-menu"
        >
          {navItems.map((item, i) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={(e) => { e.preventDefault(); scrollTo(item); }}
              style={{
                display: "block",
                padding: "0.8rem 1rem",
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "1rem",
                color: activeSection === item.toLowerCase() ? "#06b6d4" : "#cbd5e1",
                textDecoration: "none",
                borderLeft: activeSection === item.toLowerCase() ? "2px solid #06b6d4" : "2px solid transparent",
                animation: `slideIn 0.3s ease ${i * 0.05}s both`,
              }}
            >
              {item}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

// ============================================================
// Social Icon Components
// ============================================================
function LinkedInIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function ExternalLinkIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15,3 21,3 21,9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

function ChevronDown() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6,9 12,15 18,9" />
    </svg>
  );
}

// ============================================================
// Hero Section
// ============================================================
function HeroSection() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { setTimeout(() => setLoaded(true), 100); }, []);

  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        padding: "6rem 1.5rem 4rem",
      }}
    >
      {/* Animated background orbs */}
      <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        {/* Grid pattern */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: "linear-gradient(rgba(6,182,212,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.03) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div
        style={{
          maxWidth: "1200px",
          width: "100%",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "3rem",
          alignItems: "center",
          position: "relative",
          zIndex: 1,
        }}
        className="hero-grid"
      >
        {/* Left Content */}
        <div>
          <div
            style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? "translateY(0)" : "translateY(30px)",
              transition: "all 0.8s ease 0.2s",
            }}
          >
            <div
              style={{
                display: "inline-block",
                padding: "0.35rem 1rem",
                borderRadius: "9999px",
                border: "1px solid rgba(6, 182, 212, 0.3)",
                background: "rgba(6, 182, 212, 0.08)",
                marginBottom: "1.5rem",
              }}
            >
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", color: "#06b6d4", letterSpacing: "0.05em" }}>
                👋 Welcome to my portfolio
              </span>
            </div>
          </div>

          <h1
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              fontWeight: 800,
              lineHeight: 1.1,
              color: "#f1f5f9",
              letterSpacing: "-0.03em",
              marginBottom: "0.5rem",
              opacity: loaded ? 1 : 0,
              transform: loaded ? "translateY(0)" : "translateY(30px)",
              transition: "all 0.8s ease 0.35s",
            }}
          >
            Hi, I'm{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #06b6d4, #818cf8, #c084fc)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Shifali Gupta
            </span>
          </h1>

          <div
            style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? "translateY(0)" : "translateY(30px)",
              transition: "all 0.8s ease 0.5s",
            }}
          >
            <h2
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "clamp(1rem, 2vw, 1.3rem)",
                fontWeight: 500,
                color: "#06b6d4",
                marginBottom: "1rem",
                letterSpacing: "0.01em",
              }}
            >
              AI/ML Software Developer | Full Stack Developer
            </h2>

            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "1.05rem",
                color: "#94a3b8",
                lineHeight: 1.7,
                maxWidth: "500px",
                marginBottom: "2rem",
              }}
            >
              Building intelligent AI-powered applications and scalable web platforms.
            </p>
          </div>

          <div
            style={{
              display: "flex",
              gap: "1rem",
              flexWrap: "wrap",
              marginBottom: "2rem",
              opacity: loaded ? 1 : 0,
              transform: loaded ? "translateY(0)" : "translateY(30px)",
              transition: "all 0.8s ease 0.65s",
            }}
          >
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }}
              className="btn-primary"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.95rem",
                fontWeight: 600,
                padding: "0.8rem 2rem",
                borderRadius: "12px",
                border: "none",
                background: "linear-gradient(135deg, #06b6d4, #818cf8)",
                color: "#020617",
                cursor: "pointer",
                textDecoration: "none",
                display: "inline-block",
                transition: "all 0.3s ease",
              }}
            >
              Hire Me
            </a>
            <a
              href={`mailto:${SOCIAL_LINKS.email}`}
              className="btn-secondary"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.95rem",
                fontWeight: 600,
                padding: "0.8rem 2rem",
                borderRadius: "12px",
                border: "1px solid rgba(6, 182, 212, 0.4)",
                background: "rgba(6, 182, 212, 0.08)",
                color: "#06b6d4",
                cursor: "pointer",
                textDecoration: "none",
                display: "inline-block",
                transition: "all 0.3s ease",
              }}
            >
              Let's Talk
            </a>
          </div>

          {/* Social Icons */}
          <div
            style={{
              display: "flex",
              gap: "1rem",
              opacity: loaded ? 1 : 0,
              transform: loaded ? "translateY(0)" : "translateY(30px)",
              transition: "all 0.8s ease 0.8s",
            }}
          >
            {[
              { icon: <LinkedInIcon />, url: SOCIAL_LINKS.linkedin, label: "LinkedIn" },
              { icon: <GitHubIcon />, url: SOCIAL_LINKS.github, label: "GitHub" },
              { icon: <EmailIcon />, url: `mailto:${SOCIAL_LINKS.email}`, label: "Email" },
            ].map((social) => (
              <a
                key={social.label}
                href={social.url}
                target={social.label !== "Email" ? "_blank" : undefined}
                rel={social.label !== "Email" ? "noopener noreferrer" : undefined}
                aria-label={social.label}
                className="social-icon"
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "12px",
                  border: "1px solid rgba(148, 163, 184, 0.2)",
                  background: "rgba(15, 23, 42, 0.6)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#94a3b8",
                  textDecoration: "none",
                  transition: "all 0.3s ease",
                }}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Right - Profile Image */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            opacity: loaded ? 1 : 0,
            transform: loaded ? "scale(1)" : "scale(0.9)",
            transition: "all 1s ease 0.5s",
          }}
          className="hero-image-wrapper"
        >
          <div style={{ position: "relative" }}>
            {/* Glow ring */}
            <div
              className="profile-glow"
              style={{
                position: "absolute",
                inset: "-8px",
                borderRadius: "50%",
                background: "linear-gradient(135deg, #06b6d4, #818cf8, #c084fc, #06b6d4)",
                backgroundSize: "300% 300%",
                filter: "blur(2px)",
                opacity: 0.7,
              }}
            />
            <div
              style={{
                width: "clamp(240px, 22vw, 320px)",
                height: "clamp(240px, 22vw, 320px)",
                borderRadius: "50%",
                overflow: "hidden",
                position: "relative",
                border: "3px solid rgba(2, 6, 23, 0.8)",
                background: "#0f172a",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "4rem",
                  background: "linear-gradient(135deg, rgba(6,182,212,0.15), rgba(129,140,248,0.15))",
                  color: "#06b6d4",
                  fontFamily: "'Outfit', sans-serif",
                  fontWeight: 700,
                }}
              >
                SG
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="scroll-indicator"
        style={{
          position: "absolute",
          bottom: "2rem",
          left: "50%",
          transform: "translateX(-50%)",
          opacity: loaded ? 0.6 : 0,
          transition: "opacity 1s ease 1.5s",
          cursor: "pointer",
        }}
        onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
      >
        <div style={{ color: "#94a3b8", display: "flex", flexDirection: "column", alignItems: "center", gap: "0.25rem" }}>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", letterSpacing: "0.1em" }}>SCROLL</span>
          <div className="bounce-arrow"><ChevronDown /></div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// About Section
// ============================================================
function AboutSection() {
  return (
    <section id="about" style={{ padding: "6rem 1.5rem", position: "relative" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <AnimatedSection>
          <SectionTitle subtitle="Get to know me">About Me</SectionTitle>
        </AnimatedSection>
        <AnimatedSection delay={0.15}>
          <GlassCard className="about-card">
            <div style={{ display: "flex", gap: "2rem", alignItems: "flex-start", flexWrap: "wrap" }}>
              <div style={{ flex: 1, minWidth: "280px" }}>
                <p
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "1.05rem",
                    color: "#cbd5e1",
                    lineHeight: 1.85,
                    marginBottom: "1.5rem",
                  }}
                >
                  Results-driven <span style={{ color: "#06b6d4", fontWeight: 600 }}>Full Stack Developer</span> with 2+ years of experience specializing in{" "}
                  <span style={{ color: "#818cf8", fontWeight: 600 }}>AI-driven solutions</span>, NLP, and LLM-based applications. Experienced in building scalable web applications using Django, Flask, React, and TypeScript, with a strong focus on integrating cutting-edge AI technologies.
                </p>
                <p
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "1.05rem",
                    color: "#cbd5e1",
                    lineHeight: 1.85,
                  }}
                >
                  Demonstrated ability to optimize databases, automate workflows, and deliver production-ready enterprise solutions. Passionate about building intelligent systems that make a real-world impact.
                </p>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", minWidth: "220px" }}>
                {[
                  { num: "2+", label: "Years Exp" },
                  { num: "5+", label: "Projects" },
                  { num: "3+", label: "AI/ML Apps" },
                  { num: "95%", label: "Accuracy" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    style={{
                      textAlign: "center",
                      padding: "1rem",
                      borderRadius: "12px",
                      border: "1px solid rgba(6, 182, 212, 0.1)",
                      background: "rgba(6, 182, 212, 0.04)",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "'Outfit', sans-serif",
                        fontSize: "1.6rem",
                        fontWeight: 700,
                        background: "linear-gradient(135deg, #06b6d4, #818cf8)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      {stat.num}
                    </div>
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem", color: "#94a3b8", marginTop: "0.2rem" }}>
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>
        </AnimatedSection>
      </div>
    </section>
  );
}

// ============================================================
// Skills Section
// ============================================================
const SKILL_CATEGORIES = [
  { title: "Programming", icon: "⌨️", skills: ["Python", "JavaScript", "TypeScript"], color: "#06b6d4" },
  { title: "Frontend", icon: "🎨", skills: ["React", "React Native", "Tailwind CSS", "Vite"], color: "#818cf8" },
  { title: "Backend", icon: "⚙️", skills: ["Django", "Flask", "REST APIs", "WebSocket"], color: "#c084fc" },
  { title: "AI / ML", icon: "🧠", skills: ["LLM Development", "NLP", "AI Agents", "Prompt Engineering", "Model Fine-tuning"], color: "#f472b6" },
  { title: "Database & Cloud", icon: "☁️", skills: ["PostgreSQL", "MySQL", "AWS S3"], color: "#34d399" },
  { title: "Tools", icon: "🔧", skills: ["Git", "Agile/Scrum", "PyMuPDF", "Role-based Auth"], color: "#fbbf24" },
];

function SkillsSection() {
  return (
    <section id="skills" style={{ padding: "6rem 1.5rem", position: "relative" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <AnimatedSection>
          <SectionTitle subtitle="Technologies I work with">Skills & Expertise</SectionTitle>
        </AnimatedSection>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "1.25rem",
          }}
        >
          {SKILL_CATEGORIES.map((cat, i) => (
            <AnimatedSection key={cat.title} delay={i * 0.08}>
              <GlassCard>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
                  <span style={{ fontSize: "1.4rem" }}>{cat.icon}</span>
                  <h3
                    style={{
                      fontFamily: "'Outfit', sans-serif",
                      fontSize: "1.1rem",
                      fontWeight: 600,
                      color: cat.color,
                    }}
                  >
                    {cat.title}
                  </h3>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: "0.82rem",
                        padding: "0.35rem 0.85rem",
                        borderRadius: "8px",
                        border: `1px solid ${cat.color}22`,
                        background: `${cat.color}10`,
                        color: "#cbd5e1",
                        fontWeight: 500,
                        transition: "all 0.3s ease",
                      }}
                      className="skill-tag"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// Experience Section
// ============================================================
const EXPERIENCES = [
  {
    title: "Full Stack Developer & AI Specialist",
    company: "LensVox Pvt Ltd",
    period: "April 2025 – Present",
    current: true,
    points: [
      "Spearhead development of AI-driven NLP and LLM applications, including prompt engineering and model evaluation for production-grade systems",
      "Architect and deploy scalable full-stack applications using Django, Flask, React, and TypeScript",
      "Lead development of mission-critical enterprise solutions from conceptualization to production deployment",
      "Conduct comprehensive bug resolution and system optimization for high reliability",
    ],
  },
  {
    title: "Python Developer",
    company: "Ramakrishna Electro Components Pvt Ltd",
    period: "April 2024 – March 2025",
    current: false,
    points: [
      "Engineered and optimized database architecture for Smart Meter IoT project, achieving 40% improvement in data processing efficiency",
      "Designed automated workflows reducing manual processing time by 60% and improving data accuracy",
      "Collaborated with cross-functional teams to integrate real-time data monitoring capabilities",
    ],
  },
];

function ExperienceSection() {
  return (
    <section id="experience" style={{ padding: "6rem 1.5rem", position: "relative" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <AnimatedSection>
          <SectionTitle subtitle="My professional journey">Experience</SectionTitle>
        </AnimatedSection>

        <div style={{ position: "relative" }}>
          {/* Timeline line */}
          <div
            style={{
              position: "absolute",
              left: "20px",
              top: "0",
              bottom: "0",
              width: "2px",
              background: "linear-gradient(180deg, #06b6d4, #818cf8, transparent)",
            }}
            className="timeline-line"
          />

          {EXPERIENCES.map((exp, i) => (
            <AnimatedSection key={i} delay={i * 0.15}>
              <div style={{ position: "relative", paddingLeft: "56px", marginBottom: "2.5rem" }} className="timeline-item">
                {/* Timeline dot */}
                <div
                  style={{
                    position: "absolute",
                    left: "12px",
                    top: "8px",
                    width: "18px",
                    height: "18px",
                    borderRadius: "50%",
                    border: "3px solid #06b6d4",
                    background: exp.current ? "#06b6d4" : "#020617",
                    boxShadow: exp.current ? "0 0 16px rgba(6, 182, 212, 0.5)" : "none",
                  }}
                  className="timeline-dot"
                />

                <GlassCard>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1rem" }}>
                    <div>
                      <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: "1.15rem", fontWeight: 600, color: "#f1f5f9" }}>
                        {exp.title}
                      </h3>
                      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.95rem", color: "#06b6d4", fontWeight: 500 }}>
                        {exp.company}
                      </p>
                    </div>
                    <span
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: "0.8rem",
                        padding: "0.25rem 0.75rem",
                        borderRadius: "9999px",
                        border: exp.current ? "1px solid rgba(52, 211, 153, 0.3)" : "1px solid rgba(148, 163, 184, 0.2)",
                        background: exp.current ? "rgba(52, 211, 153, 0.1)" : "rgba(148, 163, 184, 0.05)",
                        color: exp.current ? "#34d399" : "#94a3b8",
                        fontWeight: 500,
                      }}
                    >
                      {exp.period}
                    </span>
                  </div>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                    {exp.points.map((point, j) => (
                      <li
                        key={j}
                        style={{
                          fontFamily: "'DM Sans', sans-serif",
                          fontSize: "0.92rem",
                          color: "#94a3b8",
                          lineHeight: 1.7,
                          paddingLeft: "1.2rem",
                          position: "relative",
                          marginBottom: "0.5rem",
                        }}
                      >
                        <span style={{ position: "absolute", left: 0, color: "#06b6d4" }}>▸</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// Projects Section
// ============================================================
const PROJECTS = [
  {
    title: "FinDoc AI Extractor",
    subtitle: "Financial Document Data Extraction Platform",
    tech: ["Django", "React", "TypeScript", "PyMuPDF", "AI/ML"],
    color: "#06b6d4",
    features: [
      "Intelligent financial document table extraction",
      "Dual-panel PDF + HTML real-time validation UI",
      "Superscript & indentation detection algorithms",
      "95% accuracy improvement in formatting detection",
      "70% faster validation workflow",
    ],
  },
  {
    title: "WorkSync Pro",
    subtitle: "Enterprise Collaboration & Task Management",
    tech: ["Django", "React", "TypeScript", "AWS S3", "WebSocket", "PostgreSQL"],
    color: "#818cf8",
    badge: "Production",
    features: [
      "Enterprise task & team collaboration platform",
      "Role-based authentication & permission system",
      "Real-time team chat via WebSocket",
      "Document storage with AWS S3 & version control",
      "Team-based workflow & task assignment",
    ],
  },
  {
    title: "Cosmic Insights",
    subtitle: "AI-Powered Astrology Mobile App",
    tech: ["React Native", "TypeScript", "AI Integration", "REST APIs"],
    color: "#c084fc",
    features: [
      "AI-powered personalized astrology predictions",
      "Cross-platform mobile app (iOS & Android)",
      "RESTful API integration for dynamic content",
      "Personalized insights with state management",
    ],
  },
];

function ProjectsSection() {
  return (
    <section id="projects" style={{ padding: "6rem 1.5rem", position: "relative" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <AnimatedSection>
          <SectionTitle subtitle="Featured work">Key Projects</SectionTitle>
        </AnimatedSection>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
            gap: "1.5rem",
          }}
          className="projects-grid"
        >
          {PROJECTS.map((project, i) => (
            <AnimatedSection key={project.title} delay={i * 0.12}>
              <GlassCard className="project-card" hover>
                {/* Colored accent line */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: "3px",
                    background: `linear-gradient(90deg, ${project.color}, transparent)`,
                    borderRadius: "2px 2px 0 0",
                  }}
                />

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.5rem" }}>
                  <h3
                    style={{
                      fontFamily: "'Outfit', sans-serif",
                      fontSize: "1.2rem",
                      fontWeight: 700,
                      color: project.color,
                    }}
                  >
                    {project.title}
                  </h3>
                  {project.badge && (
                    <span
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: "0.7rem",
                        fontWeight: 600,
                        padding: "0.2rem 0.6rem",
                        borderRadius: "6px",
                        background: "rgba(52, 211, 153, 0.15)",
                        color: "#34d399",
                        border: "1px solid rgba(52, 211, 153, 0.3)",
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                      }}
                    >
                      {project.badge}
                    </span>
                  )}
                </div>

                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.88rem", color: "#94a3b8", marginBottom: "1rem" }}>
                  {project.subtitle}
                </p>

                {/* Tech tags */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginBottom: "1.2rem" }}>
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      style={{
                        fontFamily: "'DM Mono', monospace",
                        fontSize: "0.72rem",
                        padding: "0.2rem 0.5rem",
                        borderRadius: "4px",
                        background: "rgba(6, 182, 212, 0.08)",
                        color: "#67e8f9",
                        border: "1px solid rgba(6, 182, 212, 0.15)",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Features */}
                <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  {project.features.map((f, j) => (
                    <li
                      key={j}
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: "0.85rem",
                        color: "#94a3b8",
                        lineHeight: 1.6,
                        paddingLeft: "1rem",
                        position: "relative",
                        marginBottom: "0.35rem",
                      }}
                    >
                      <span style={{ position: "absolute", left: 0, color: project.color }}>◆</span>
                      {f}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// Education Section
// ============================================================
function EducationSection() {
  return (
    <section id="education" style={{ padding: "6rem 1.5rem", position: "relative" }}>
      <div style={{ maxWidth: "700px", margin: "0 auto" }}>
        <AnimatedSection>
          <SectionTitle subtitle="Academic background">Education</SectionTitle>
        </AnimatedSection>
        <AnimatedSection delay={0.15}>
          <GlassCard>
            <div style={{ display: "flex", alignItems: "flex-start", gap: "1.25rem" }}>
              <div
                style={{
                  width: "56px",
                  height: "56px",
                  borderRadius: "14px",
                  background: "linear-gradient(135deg, rgba(6,182,212,0.15), rgba(129,140,248,0.15))",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.5rem",
                  flexShrink: 0,
                }}
              >
                🎓
              </div>
              <div>
                <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: "1.15rem", fontWeight: 600, color: "#f1f5f9", marginBottom: "0.3rem" }}>
                  Bachelor of Technology (B.Tech)
                </h3>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1rem", color: "#06b6d4", fontWeight: 500, marginBottom: "0.2rem" }}>
                  Electronics & Communication Engineering
                </p>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", color: "#94a3b8", marginBottom: "0.3rem" }}>
                  Meerut Institute of Engineering and Technology, AKTU
                </p>
                <span
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "0.8rem",
                    padding: "0.25rem 0.75rem",
                    borderRadius: "8px",
                    background: "rgba(129, 140, 248, 0.1)",
                    border: "1px solid rgba(129, 140, 248, 0.2)",
                    color: "#818cf8",
                  }}
                >
                  2020 – 2024
                </span>
              </div>
            </div>
          </GlassCard>
        </AnimatedSection>
      </div>
    </section>
  );
}

// ============================================================
// Contact Section
// ============================================================
function ContactSection() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: "", email: "", message: "" });
  };

  const inputStyle = {
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "0.95rem",
    width: "100%",
    padding: "0.85rem 1rem",
    borderRadius: "12px",
    border: "1px solid rgba(148, 163, 184, 0.15)",
    background: "rgba(15, 23, 42, 0.8)",
    color: "#f1f5f9",
    outline: "none",
    transition: "border-color 0.3s ease, box-shadow 0.3s ease",
    boxSizing: "border-box",
  };

  return (
    <section id="contact" style={{ padding: "6rem 1.5rem", position: "relative" }}>
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        <AnimatedSection>
          <SectionTitle subtitle="Let's work together">Get In Touch</SectionTitle>
        </AnimatedSection>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }} className="contact-grid">
          {/* Form */}
          <AnimatedSection delay={0.1}>
            <GlassCard hover={false}>
              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: "1rem" }}>
                  <label style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", color: "#94a3b8", display: "block", marginBottom: "0.4rem" }}>
                    Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your name"
                    required
                    style={inputStyle}
                    onFocus={(e) => { e.target.style.borderColor = "#06b6d4"; e.target.style.boxShadow = "0 0 0 3px rgba(6,182,212,0.1)"; }}
                    onBlur={(e) => { e.target.style.borderColor = "rgba(148, 163, 184, 0.15)"; e.target.style.boxShadow = "none"; }}
                  />
                </div>
                <div style={{ marginBottom: "1rem" }}>
                  <label style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", color: "#94a3b8", display: "block", marginBottom: "0.4rem" }}>
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="your.email@example.com"
                    required
                    style={inputStyle}
                    onFocus={(e) => { e.target.style.borderColor = "#06b6d4"; e.target.style.boxShadow = "0 0 0 3px rgba(6,182,212,0.1)"; }}
                    onBlur={(e) => { e.target.style.borderColor = "rgba(148, 163, 184, 0.15)"; e.target.style.boxShadow = "none"; }}
                  />
                </div>
                <div style={{ marginBottom: "1.5rem" }}>
                  <label style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", color: "#94a3b8", display: "block", marginBottom: "0.4rem" }}>
                    Message
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Your message..."
                    required
                    rows={4}
                    style={{ ...inputStyle, resize: "vertical", minHeight: "100px" }}
                    onFocus={(e) => { e.target.style.borderColor = "#06b6d4"; e.target.style.boxShadow = "0 0 0 3px rgba(6,182,212,0.1)"; }}
                    onBlur={(e) => { e.target.style.borderColor = "rgba(148, 163, 184, 0.15)"; e.target.style.boxShadow = "none"; }}
                  />
                </div>
                <button
                  type="submit"
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "0.95rem",
                    fontWeight: 600,
                    width: "100%",
                    padding: "0.85rem",
                    borderRadius: "12px",
                    border: "none",
                    background: submitted ? "#34d399" : "linear-gradient(135deg, #06b6d4, #818cf8)",
                    color: "#020617",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                  }}
                >
                  {submitted ? "✓ Message Sent!" : "Send Message"}
                </button>
              </form>
            </GlassCard>
          </AnimatedSection>

          {/* Contact Info */}
          <AnimatedSection delay={0.25}>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <GlassCard>
                <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "12px",
                      background: "rgba(6, 182, 212, 0.1)",
                      border: "1px solid rgba(6, 182, 212, 0.2)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#06b6d4",
                      flexShrink: 0,
                    }}
                  >
                    <EmailIcon />
                  </div>
                  <div>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.82rem", color: "#94a3b8" }}>Email</p>
                    <a
                      href={`mailto:${SOCIAL_LINKS.email}`}
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: "0.95rem",
                        color: "#f1f5f9",
                        textDecoration: "none",
                        transition: "color 0.3s",
                      }}
                      onMouseEnter={(e) => (e.target.style.color = "#06b6d4")}
                      onMouseLeave={(e) => (e.target.style.color = "#f1f5f9")}
                    >
                      {SOCIAL_LINKS.email}
                    </a>
                  </div>
                </div>
              </GlassCard>

              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: "none" }}
              >
                <GlassCard>
                  <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                    <div
                      style={{
                        width: "44px",
                        height: "44px",
                        borderRadius: "12px",
                        background: "rgba(129, 140, 248, 0.1)",
                        border: "1px solid rgba(129, 140, 248, 0.2)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#818cf8",
                        flexShrink: 0,
                      }}
                    >
                      <LinkedInIcon />
                    </div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.82rem", color: "#94a3b8" }}>LinkedIn</p>
                      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.95rem", color: "#f1f5f9" }}>
                        https://www.linkedin.com/in/shifali-gupta-sg
                      </p>
                    </div>
                    <ExternalLinkIcon />
                  </div>
                </GlassCard>
              </a>

              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: "none" }}
              >
                <GlassCard>
                  <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                    <div
                      style={{
                        width: "44px",
                        height: "44px",
                        borderRadius: "12px",
                        background: "rgba(192, 132, 252, 0.1)",
                        border: "1px solid rgba(192, 132, 252, 0.2)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#c084fc",
                        flexShrink: 0,
                      }}
                    >
                      <GitHubIcon />
                    </div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.82rem", color: "#94a3b8" }}>GitHub</p>
                      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.95rem", color: "#f1f5f9" }}>
                        shifali-143
                      </p>
                    </div>
                    <ExternalLinkIcon />
                  </div>
                </GlassCard>
              </a>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// Footer
// ============================================================
function Footer() {
  return (
    <footer
      style={{
        padding: "2.5rem 1.5rem",
        borderTop: "1px solid rgba(148, 163, 184, 0.08)",
        textAlign: "center",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "center", gap: "1rem", marginBottom: "1.25rem" }}>
          {[
            { icon: <LinkedInIcon />, url: SOCIAL_LINKS.linkedin, label: "LinkedIn" },
            { icon: <GitHubIcon />, url: SOCIAL_LINKS.github, label: "GitHub" },
            { icon: <EmailIcon />, url: `mailto:${SOCIAL_LINKS.email}`, label: "Email" },
          ].map((s) => (
            <a
              key={s.label}
              href={s.url}
              target={s.label !== "Email" ? "_blank" : undefined}
              rel={s.label !== "Email" ? "noopener noreferrer" : undefined}
              aria-label={s.label}
              className="social-icon"
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "10px",
                border: "1px solid rgba(148, 163, 184, 0.15)",
                background: "rgba(15, 23, 42, 0.6)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#94a3b8",
                textDecoration: "none",
                transition: "all 0.3s ease",
              }}
            >
              {s.icon}
            </a>
          ))}
        </div>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", color: "#475569" }}>
          © {new Date().getFullYear()} Shifali Gupta. Crafted with passion & code.
        </p>
      </div>
    </footer>
  );
}

// ============================================================
// Main App
// ============================================================
export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = ["home", "about", "skills", "experience", "projects", "education", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.3 }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Google Fonts */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&family=DM+Sans:wght@400;500;600;700&family=DM+Mono:wght@400;500&display=swap"
        rel="stylesheet"
      />

      <style>{`
        *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

        html {
          scroll-behavior: smooth;
          scrollbar-width: thin;
          scrollbar-color: #06b6d4 #020617;
        }

        body, #root {
          font-family: 'DM Sans', sans-serif;
          background: #020617;
          color: #f1f5f9;
          min-height: 100vh;
          overflow-x: hidden;
        }

        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #020617; }
        ::-webkit-scrollbar-thumb { background: #06b6d4; border-radius: 3px; }

        /* Animated orbs */
        .orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.12;
          animation: float 20s ease-in-out infinite;
        }
        .orb-1 {
          width: 500px; height: 500px;
          background: #06b6d4;
          top: -10%; right: -10%;
          animation-delay: 0s;
        }
        .orb-2 {
          width: 400px; height: 400px;
          background: #818cf8;
          bottom: -5%; left: -5%;
          animation-delay: -7s;
        }
        .orb-3 {
          width: 300px; height: 300px;
          background: #c084fc;
          top: 40%; left: 30%;
          animation-delay: -14s;
        }

        @keyframes float {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(30px, -30px) scale(1.05); }
          50% { transform: translate(-20px, 20px) scale(0.95); }
          75% { transform: translate(15px, 15px) scale(1.02); }
        }

        /* Profile glow animation */
        .profile-glow {
          animation: glowSpin 4s linear infinite;
        }
        @keyframes glowSpin {
          0% { background-position: 0% 50%; }
          100% { background-position: 300% 50%; }
        }

        /* Bounce arrow */
        .bounce-arrow {
          animation: bounce 2s ease-in-out infinite;
        }
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-8px); }
          60% { transform: translateY(-4px); }
        }

        /* Slide in for mobile menu */
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(-16px); }
          to { opacity: 1; transform: translateX(0); }
        }

        /* Glass card hover */
        .glass-card-hover {
          transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
        }
        .glass-card-hover:hover {
          transform: translateY(-4px);
          border-color: rgba(6, 182, 212, 0.25);
          box-shadow: 0 8px 32px rgba(6, 182, 212, 0.08);
        }

        /* Social icon hover */
        .social-icon:hover {
          color: #06b6d4 !important;
          border-color: rgba(6, 182, 212, 0.5) !important;
          background: rgba(6, 182, 212, 0.1) !important;
          transform: translateY(-2px);
          box-shadow: 0 4px 16px rgba(6, 182, 212, 0.15);
        }

        /* Button hover effects */
        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(6, 182, 212, 0.3);
        }
        .btn-secondary:hover {
          background: rgba(6, 182, 212, 0.15) !important;
          transform: translateY(-2px);
        }

        /* Skill tag hover */
        .skill-tag:hover {
          transform: translateY(-1px);
          box-shadow: 0 2px 8px rgba(0,0,0,0.2);
        }

        /* Responsive */
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-mobile-toggle { display: block !important; }
          .hero-grid {
            grid-template-columns: 1fr !important;
            text-align: center;
          }
          .hero-image-wrapper {
            order: -1;
          }
          .contact-grid {
            grid-template-columns: 1fr !important;
          }
          .timeline-line { left: 12px !important; }
          .timeline-item { padding-left: 40px !important; }
          .timeline-dot { left: 4px !important; }
          .projects-grid {
            grid-template-columns: 1fr !important;
          }
        }

        @media (max-width: 480px) {
          .hero-grid {
            padding: 0 !important;
          }
        }

        /* Focus styles for accessibility */
        a:focus-visible, button:focus-visible, input:focus-visible, textarea:focus-visible {
          outline: 2px solid #06b6d4;
          outline-offset: 2px;
        }
      `}</style>

      <div style={{ minHeight: "100vh", position: "relative" }}>
        <Navbar activeSection={activeSection} />
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <EducationSection />
        <ContactSection />
        <Footer />
      </div>
    </>
  );
}
