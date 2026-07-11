import { motion } from "framer-motion";
import { ExternalLink, ArrowUpRight } from "lucide-react";

const ACCENT = "#EF6C33";
const LIGHT_BLUE = "#ABDFF1";
const NAVY = "#0C4A60";

// =========================
// ✅ UPDATE THESE
// =========================
const projects = [
  {
    title: "PC Build Advisor",
    desc: "AI-powered PC recommendation system that matches components to budget, use-case, and compatibility constraints.",
    tags: ["React", "OpenAI API", "Node.js"],
    demo: "https://yourdomain.com/pc-advisor",
  },
  {
    title: "Finance Tracker",
    desc: "Interactive dashboard for tracking income, expenses, and savings goals with live data visualization.",
    tags: ["React", "Rails API", "Chart.js"],
    demo: "https://yourdomain.com/finance",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      style={{
        position: "relative",
        padding: "100px 24px",
        background: `linear-gradient(135deg, ${NAVY} 0%, #082f3d 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Background dot grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.08,
          pointerEvents: "none",
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div style={{ position: "relative", maxWidth: 1280, margin: "0 auto" }}>
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{ marginBottom: 56 }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "6px 16px",
              borderRadius: 9999,
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.2em",
              color: LIGHT_BLUE,
              marginBottom: 20,
              textTransform: "uppercase",
            }}
          >
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: ACCENT }} />
            Portfolio
          </div>

          <h2
            style={{
              fontSize: "clamp(2.25rem, 5vw, 3rem)",
              fontWeight: 900,
              color: "#fff",
              textTransform: "uppercase",
              letterSpacing: "-0.03em",
              margin: 0,
              lineHeight: 1.1,
            }}
          >
            Selected Works
          </h2>
        </motion.div>

        {/* Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 24 }} className="projects-grid">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              style={{
                position: "relative",
                borderRadius: 18,
                padding: 28,
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                transition: "border-color 0.3s, background 0.3s, box-shadow 0.3s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = `${ACCENT}55`;
                e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                e.currentTarget.style.boxShadow = `0 20px 50px -20px ${ACCENT}55`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                e.currentTarget.style.background = "rgba(255,255,255,0.03)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              {/* Index number watermark */}
              <span
                style={{
                  position: "absolute",
                  top: 12,
                  right: 20,
                  fontSize: 60,
                  fontWeight: 900,
                  color: "rgba(255,255,255,0.03)",
                  lineHeight: 1,
                  userSelect: "none",
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>

              {/* Glow corner */}
              <div
                style={{
                  position: "absolute",
                  top: -50,
                  left: -50,
                  width: 140,
                  height: 140,
                  borderRadius: "50%",
                  background: `radial-gradient(circle, ${ACCENT}1a, transparent 70%)`,
                  pointerEvents: "none",
                }}
              />

              <h3
                style={{
                  color: "#fff",
                  fontSize: 22,
                  fontWeight: 800,
                  marginBottom: 12,
                  position: "relative",
                  zIndex: 1,
                }}
              >
                {p.title}
              </h3>

              <p
                style={{
                  color: "#E1DDDB",
                  fontSize: 14,
                  opacity: 0.75,
                  lineHeight: 1.7,
                  marginBottom: 20,
                  flex: 1,
                  position: "relative",
                  zIndex: 1,
                }}
              >
                {p.desc}
              </p>

              {/* Tags */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 24, position: "relative", zIndex: 1 }}>
                {p.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontSize: 11,
                      fontFamily: "monospace",
                      letterSpacing: "0.05em",
                      padding: "4px 10px",
                      borderRadius: 6,
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      color: LIGHT_BLUE,
                      opacity: 0.7,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div style={{ display: "flex", gap: 16, position: "relative", zIndex: 1 }}>
                <a
                  href={p.demo}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    color: LIGHT_BLUE,
                    fontWeight: 800,
                    fontSize: 11,
                    letterSpacing: "0.15em",
                    textDecoration: "none",
                    textTransform: "uppercase",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.textDecoration = "underline")}
                  onMouseLeave={(e) => (e.currentTarget.style.textDecoration = "none")}
                >
                  <ExternalLink size={14} />
                  Live System
                  <ArrowUpRight size={12} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Responsive columns */}
      <style>{`
        @media (min-width: 768px) {
          .projects-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (min-width: 1024px) {
          .projects-grid { grid-template-columns: 1fr 1fr 1fr !important; }
        }
      `}</style>
    </section>
  );
}