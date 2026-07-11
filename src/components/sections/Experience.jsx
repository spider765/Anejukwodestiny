import { motion } from "framer-motion";
import { Zap, Server, Palette, BarChart3, ArrowRight } from "lucide-react";

const ACCENT = "#EF6C33";
const LIGHT_BLUE = "#ABDFF1";

const skills = [
  {
    icon: Zap,
    code: "01",
    title: "Core Architecture",
    desc: "Building resilient React ecosystems with Vite and modern state management.",
    tags: ["React", "Vite", "TypeScript"],
  },
  {
    icon: Server,
    code: "02",
    title: "Backend Systems",
    desc: "Crafting scalable Ruby on Rails APIs and background processing units.",
    tags: ["Ruby on Rails", "PostgreSQL", "Redis"],
  },
  {
    icon: Palette,
    code: "03",
    title: "Interface Design",
    desc: "User-centric UI/UX focused on accessibility and high-conversion flows.",
    tags: ["Figma", "Accessibility", "Design Systems"],
  },
  {
    icon: BarChart3,
    code: "04",
    title: "Intelligence",
    desc: "Integrating AI models and real-time data visualization dashboards.",
    tags: ["LLM APIs", "Data Viz", "MLOps"],
  },
];

export default function Experience() {
  return (
    <section style={{ padding: "120px 24px", position: "relative" }}>
      <div style={{ maxWidth: 1152, margin: "0 auto" }}>
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            flexWrap: "wrap",
            gap: 24,
            marginBottom: 64,
            borderBottom: "1px solid rgba(255,255,255,0.08)",
            paddingBottom: 32,
          }}
        >
          <div>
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
              Capabilities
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
              Technical Arsenal
            </h2>
          </div>

          <p
            style={{
              fontFamily: "monospace",
              fontSize: 13,
              color: "rgba(255,255,255,0.3)",
              letterSpacing: "0.1em",
              margin: 0,
            }}
          >
            {String(skills.length).padStart(2, "0")} MODULES LOADED
          </p>
        </motion.div>

        {/* Rows */}
        <div>
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                style={{
                  position: "relative",
                  display: "grid",
                  gridTemplateColumns: "auto auto 1fr",
                  alignItems: "center",
                  gap: 24,
                  padding: "28px 16px",
                  borderBottom: index === skills.length - 1 ? "none" : "1px solid rgba(255,255,255,0.06)",
                  transition: "background 0.3s, padding-left 0.3s",
                  cursor: "default",
                }}
                className="skill-row"
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.02)";
                  e.currentTarget.style.paddingLeft = "28px";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.paddingLeft = "16px";
                }}
              >
                {/* Index code */}
                <span
                  style={{
                    fontFamily: "monospace",
                    fontSize: 14,
                    color: "rgba(255,255,255,0.25)",
                    letterSpacing: "0.1em",
                    width: 32,
                  }}
                >
                  {skill.code}
                </span>

                {/* Icon badge */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 52,
                    height: 52,
                    borderRadius: 14,
                    background: "rgba(239,108,51,0.12)",
                    color: ACCENT,
                    flexShrink: 0,
                  }}
                >
                  <Icon size={22} />
                </div>

                {/* Content */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr",
                    gap: 12,
                  }}
                  className="skill-content"
                >
                  <div>
                    <h3
                      style={{
                        color: "#fff",
                        fontSize: 20,
                        fontWeight: 800,
                        margin: 0,
                        marginBottom: 6,
                        letterSpacing: "-0.01em",
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                      }}
                    >
                      {skill.title}
                      <ArrowRight
                        size={16}
                        style={{
                          color: ACCENT,
                          opacity: 0,
                          transform: "translateX(-6px)",
                          transition: "opacity 0.3s, transform 0.3s",
                        }}
                        className="skill-arrow"
                      />
                    </h3>
                    <p
                      style={{
                        color: "#E1DDDB",
                        fontSize: 14,
                        opacity: 0.7,
                        lineHeight: 1.7,
                        margin: 0,
                        maxWidth: 520,
                      }}
                    >
                      {skill.desc}
                    </p>
                  </div>

                  {/* Tags */}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {skill.tags.map((tag) => (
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
                          opacity: 0.65,
                          whiteSpace: "nowrap",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Hover arrow reveal + responsive content layout */}
      <style>{`
        .skill-row:hover .skill-arrow {
          opacity: 1 !important;
          transform: translateX(0) !important;
        }
        @media (min-width: 768px) {
          .skill-content {
            grid-template-columns: 1fr auto !important;
            align-items: center !important;
          }
        }
        @media (max-width: 640px) {
          .skill-row {
            grid-template-columns: auto 1fr !important;
          }
          .skill-row > span:first-child {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}