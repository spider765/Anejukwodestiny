import { motion } from "framer-motion";
import { Zap, Repeat, Cpu } from "lucide-react";

const ACCENT = "#EF6C33";
const LIGHT_BLUE = "#ABDFF1";
const NAVY = "#0C4A60";

export default function SaaS() {
  const features = [
    { 
      icon: Zap, 
      title: "Smart Automation", 
      desc: "AI-driven workflows that eliminate redundant tasks and streamline operations.",
      tag: "Intelligence"
    },
    { 
      icon: Repeat, 
      title: "Real-time Sync", 
      desc: "Instantaneous data updates using ActionCable and high-performance WebSockets.",
      tag: "Connectivity"
    },
    { 
      icon: Cpu, 
      title: "Edge Performance", 
      desc: "Optimized React structures and SSR patterns ensuring top-tier Lighthouse scores.",
      tag: "Optimization"
    }
  ];

  return (
    <section 
      id="saas"
      style={{ 
        padding: "120px 24px", 
        position: "relative",
        background: "rgba(0,0,0,0.15)",
        overflow: "hidden"
      }}
    >
      {/* Background elements */}
      <div className="absolute inset-0 dot-grid opacity-5 pointer-events-none" />
      
      <div style={{ maxWidth: 1152, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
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
            Architecture
          </motion.div>
          
          <h2 style={{
            fontSize: "clamp(2.25rem, 5vw, 3.5rem)",
            fontWeight: 900,
            color: "#fff",
            textTransform: "uppercase",
            letterSpacing: "-0.03em",
            marginBottom: 20,
            lineHeight: 1.1,
          }}>
            Scalable Web Systems
          </h2>
          <p style={{ color: LIGHT_BLUE, opacity: 0.7, maxWidth: 600, margin: "0 auto", fontSize: 16 }}>
            Merging Ruby on Rails reliability with high-performance React architectures to build fluid, enterprise-grade SaaS platforms.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 32 }}>
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  padding: 32,
                  borderRadius: 20,
                  transition: "transform 0.3s, border-color 0.3s",
                }}
                className="feature-card"
              >
                <div style={{
                  width: 48,
                  height: 48,
                  borderRadius: 12,
                  background: "rgba(239,108,51,0.1)",
                  color: ACCENT,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 24
                }}>
                  <Icon size={24} />
                </div>
                <h3 style={{ color: "#fff", fontSize: 20, fontWeight: 800, marginBottom: 12 }}>{f.title}</h3>
                <p style={{ color: "#E1DDDB", opacity: 0.6, fontSize: 14, lineHeight: 1.6, marginBottom: 20 }}>{f.desc}</p>
                <span style={{
                  fontSize: 10,
                  fontFamily: "monospace",
                  letterSpacing: "0.1em",
                  padding: "4px 8px",
                  background: "rgba(255,255,255,0.05)",
                  borderRadius: 4,
                  color: LIGHT_BLUE,
                  textTransform: "uppercase"
                }}>{f.tag}</span>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          style={{
            marginTop: 80,
            padding: "64px 32px",
            borderRadius: 32,
            background: `linear-gradient(45deg, ${NAVY}, #082f3d)`,
            border: "1px solid rgba(255,255,255,0.05)",
            textAlign: "center",
            position: "relative",
            overflow: "hidden"
          }}
        >
          {/* Subtle glow effect */}
          <div style={{
            position: "absolute",
            top: "-50%",
            left: "-50%",
            width: "200%",
            height: "200%",
            background: `radial-gradient(circle, ${ACCENT}08, transparent 50%)`,
            pointerEvents: "none"
          }} />

          <h3 style={{ color: "#fff", fontSize: "clamp(1.5rem, 4vw, 2.25rem)", fontWeight: 800, marginBottom: 16 }}>
            Ready to deploy your next vision?
          </h3>
          <p style={{ color: LIGHT_BLUE, opacity: 0.6, marginBottom: 32, maxWidth: 480, margin: "0 auto 32px" }}>
            Connect to the infrastructure of the future. Let's build a system that scales with your growth.
          </p>
          
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 16 }}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                background: ACCENT,
                color: "#fff",
                padding: "16px 32px",
                borderRadius: 12,
                fontWeight: 900,
                fontSize: 13,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                border: "none",
                cursor: "pointer",
                boxShadow: `0 10px 30px -8px ${ACCENT}88`
              }}
            >
              Get Started
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                background: "transparent",
                color: "#fff",
                padding: "16px 32px",
                borderRadius: 12,
                fontWeight: 900,
                fontSize: 13,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                border: "1px solid rgba(255,255,255,0.1)",
                cursor: "pointer"
              }}
            >
              System Docs
            </motion.button>
          </div>
        </motion.div>
      </div>

      <style>{`
        .feature-card:hover {
          transform: translateY(-8px);
          border-color: ${ACCENT}44 !important;
          background: rgba(255,255,255,0.05) !important;
        }
      `}</style>
    </section>
  );
}