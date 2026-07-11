import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, TrendingUp, Cpu, BarChart3 } from "lucide-react";

const ACCENT = "#EF6C33";
const LIGHT_BLUE = "#ABDFF1";

const skillBars = [
  { label: "React", value: 95 },
  { label: "Ruby on Rails", value: 88 },
  { label: "Three.js", value: 75 },
];

// Self-contained contribution-style graph — no external Chart component needed
function ActivityGraph() {
  const weeks = 24;
  const days = 7;
  const cells = Array.from({ length: weeks * days }, () => Math.floor(Math.random() * 5));
  const opacities = [0, 0.25, 0.45, 0.7, 1];
  const colorFor = (v) =>
    v === 0 ? "rgba(255,255,255,0.05)" : `${ACCENT}${Math.round(opacities[v] * 255).toString(16).padStart(2, "0")}`;

  return (
    <div style={{ width: "100%" }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${weeks}, 1fr)`,
          gridTemplateRows: `repeat(${days}, 1fr)`,
          gridAutoFlow: "column",
          gap: 3,
          marginBottom: 14,
        }}
      >
        {cells.map((v, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.004 }}
            style={{ width: "100%", aspectRatio: "1 / 1", borderRadius: 2, background: colorFor(v) }}
          />
        ))}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 8, justifyContent: "flex-end" }}>
        <span style={{ fontSize: 11, color: "rgba(255,255,255,0.4)" }}>Less</span>
        {[0, 1, 2, 3, 4].map((v) => (
          <div key={v} style={{ width: 10, height: 10, borderRadius: 2, background: colorFor(v) }} />
        ))}
        <span style={{ fontSize: 11, color: "rgba(255,255,255,0.4)" }}>More</span>
      </div>
    </div>
  );
}

const content = {
  Integrity: {
    icon: Activity,
    label: "Metric_01",
    render: () => (
      <div style={{ display: "flex", flexDirection: "column", gap: 16, width: "100%" }}>
        {skillBars.map((skill) => (
          <div key={skill.label}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ color: "#fff", fontSize: 14, fontWeight: 700 }}>{skill.label}</span>
              <span style={{ color: ACCENT, fontSize: 12, fontFamily: "monospace" }}>{skill.value}%</span>
            </div>
            <div style={{ height: 7, borderRadius: 4, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${skill.value}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                style={{ height: "100%", borderRadius: 4, background: `linear-gradient(90deg, ${ACCENT}, #FFB199)` }}
              />
            </div>
          </div>
        ))}
      </div>
    ),
  },
  Experience: {
    icon: TrendingUp,
    label: "Metric_02",
    render: () => (
      <div style={{ display: "flex", flexDirection: "column", gap: 16, width: "100%" }}>
        <p style={{ color: "#E1DDDB", fontSize: 16, lineHeight: 1.8, margin: 0 }}>
          4+ Years in Fullstack Development & AI Integration — shipping production systems
          across backend APIs, modern frontends, and intelligent data pipelines.
        </p>
        <div style={{ display: "flex", gap: 32 }}>
          <div>
            <p style={{ fontSize: 32, fontWeight: 900, color: "#fff", margin: 0 }}>4+</p>
            <p style={{ fontSize: 11, color: LIGHT_BLUE, opacity: 0.6, margin: 0, textTransform: "uppercase", letterSpacing: "0.1em" }}>Years</p>
          </div>
          <div>
            <p style={{ fontSize: 32, fontWeight: 900, color: "#fff", margin: 0 }}>20+</p>
            <p style={{ fontSize: 11, color: LIGHT_BLUE, opacity: 0.6, margin: 0, textTransform: "uppercase", letterSpacing: "0.1em" }}>Projects</p>
          </div>
        </div>
      </div>
    ),
  },
  Velocity: {
    icon: Cpu,
    label: "Metric_03",
    render: () => (
      <div style={{ display: "flex", flexDirection: "column", gap: 16, width: "100%" }}>
        <p style={{ color: "#E1DDDB", fontSize: 16, lineHeight: 1.8, margin: 0 }}>
          Currently mastering advanced GLSL shaders and Retrieval-Augmented Generation
          (RAG) systems for next-generation AI-powered interfaces.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {["GLSL", "RAG", "Vector DBs", "LangChain"].map((tag) => (
            <span
              key={tag}
              style={{
                fontSize: 12, fontFamily: "monospace", letterSpacing: "0.05em",
                padding: "5px 12px", borderRadius: 6,
                background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
                color: LIGHT_BLUE, opacity: 0.75,
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    ),
  },
  Analytics: {
    icon: BarChart3,
    label: "Metric_04",
    render: () => <ActivityGraph />,
  },
};

export default function Dashboard() {
  const [active, setActive] = useState("Analytics");
  const sections = Object.keys(content);

  return (
    <section
      id="dashboard"
      style={{
        padding: "120px 24px",
        position: "relative",
        background: "rgba(0,0,0,0.1)",
        overflow: "hidden",
      }}
    >
      {/* Background dot grid */}
      <div
        style={{
          position: "absolute", inset: 0, opacity: 0.05, pointerEvents: "none",
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div style={{ maxWidth: 1152, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div style={{ marginBottom: 56 }}>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              padding: "6px 16px", borderRadius: 9999,
              background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
              fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", color: LIGHT_BLUE,
              marginBottom: 20, textTransform: "uppercase",
            }}
          >
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: ACCENT }} />
            Diagnostics
          </motion.div>

          <h2 style={{
            fontSize: "clamp(2.25rem, 5vw, 3rem)", fontWeight: 900, color: "#fff",
            textTransform: "uppercase", letterSpacing: "-0.03em", margin: 0, lineHeight: 1.1,
          }}>
            System Analytics
          </h2>
        </div>

        <div
          style={{ display: "flex", flexDirection: "column", gap: 16 }}
          className="dashboard-panels"
        >
          {sections.map((s) => {
            const Icon = content[s].icon;
            const isActive = active === s;

            return (
              <motion.div
                key={s}
                layout
                onClick={() => setActive(s)}
                style={{
                  cursor: "pointer",
                  borderRadius: 18,
                  padding: 28,
                  background: isActive ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.02)",
                  border: `1px solid ${isActive ? `${ACCENT}55` : "rgba(255,255,255,0.08)"}`,
                  transition: "background 0.3s, border-color 0.3s, opacity 0.3s",
                  opacity: isActive ? 1 : 0.65,
                }}
                onMouseEnter={(e) => {
                  if (!isActive) e.currentTarget.style.opacity = "0.9";
                }}
                onMouseLeave={(e) => {
                  if (!isActive) e.currentTarget.style.opacity = "0.65";
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <div
                    style={{
                      display: "flex", alignItems: "center", justifyContent: "center",
                      width: isActive ? 52 : 44, height: isActive ? 52 : 44,
                      borderRadius: 14, flexShrink: 0,
                      background: isActive ? "rgba(239,108,51,0.15)" : "rgba(255,255,255,0.04)",
                      color: isActive ? ACCENT : LIGHT_BLUE,
                      transition: "all 0.3s",
                    }}
                  >
                    <Icon size={isActive ? 24 : 20} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ color: "#fff", fontSize: isActive ? 18 : 16, fontWeight: 800, margin: 0 }}>
                      {s}
                    </h3>
                    {isActive && (
                      <span style={{ fontFamily: "monospace", fontSize: 11, color: LIGHT_BLUE, opacity: 0.5, letterSpacing: "0.1em" }}>
                        {content[s].label}
                      </span>
                    )}
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      style={{ overflow: "hidden" }}
                    >
                      <div style={{ paddingTop: 24, marginTop: 20, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                        {content[s].render()}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}