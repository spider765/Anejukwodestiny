import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, Sparkles } from "lucide-react";
import avatarImg from "../../assets/30FDCF2D-6D37-4327-BDAC-25A497185CC5.JPG";


// =========================
// ✅ UPDATE THESE
// =========================
const PROFILE = {
  firstName: "Destiny",
  lastName: "Anejukwo",
  role: "Senior Fullstack Engineer",
  stack: "Ruby on Rails · React · Distributed Systems · DevOps",
  bio: "I build robust production systems that scale. From architecting complex backends to crafting polished frontends, I focus on performance and reliability.",
  yearsExp: "4+",
  currentlyBuilding: "Advanced AI Platforms",
  currentlyBuildingSub: "MLOps & Infrastructure",
  avatar: avatarImg,
};

const ACCENT = "#EF6C33";
const NAVY = "#0C4A60";
const LIGHT_BLUE = "#ABDFF1";

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    setMounted(true);
    const check = () => setIsDesktop(window.innerWidth >= 1024);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <section
      id="hero"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        background: `linear-gradient(135deg, ${NAVY} 0%, #082f3d 100%)`,
        fontFamily: "system-ui, sans-serif",
      }}
    >
      {/* ===== Background layers ===== */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
        <div style={{
          position: "absolute", inset: 0, opacity: 0.15,
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }} />
        <div style={{
          position: "absolute", top: -128, right: -128, width: 600, height: 600,
          borderRadius: "50%", filter: "blur(120px)", opacity: 0.3, background: ACCENT,
        }} />
        <div style={{
          position: "absolute", bottom: 0, left: 0, width: 500, height: 500,
          borderRadius: "50%", filter: "blur(120px)", background: "rgba(59,130,246,0.1)",
        }} />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          style={{
            position: "absolute", top: "50%", left: "50%", width: 800, height: 800,
            transform: "translate(-50%,-50%)", opacity: 0.1, borderRadius: "50%",
            background: `conic-gradient(from 0deg, ${ACCENT}, transparent, #0EA5E9, transparent, ${ACCENT})`,
          }}
        />
        <div style={{
          position: "absolute", inset: 0,
          background: `radial-gradient(ellipse 80% 60% at 50% 40%, transparent 30%, ${NAVY} 100%)`,
        }} />
      </div>

      <div style={{ position: "relative", maxWidth: 1280, margin: "0 auto", padding: "112px 24px 80px", width: "100%", zIndex: 10 }}>
        <div style={{
          display: "flex",
          flexDirection: isDesktop ? "row" : "column",
          alignItems: "center",
          gap: isDesktop ? 64 : 48,
        }}>

          {/* TEXT CONTENT */}
          <div style={{ flex: 1, textAlign: isDesktop ? "left" : "center" }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                padding: "8px 16px", borderRadius: 9999,
                background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                fontSize: 14, fontWeight: 500, color: LIGHT_BLUE, marginBottom: 32,
              }}
            >
              <span style={{ position: "relative", display: "flex", height: 8, width: 8 }}>
                <motion.span
                  animate={{ scale: [1, 2.2], opacity: [0.75, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
                  style={{ position: "absolute", display: "inline-flex", height: "100%", width: "100%", borderRadius: "50%", background: ACCENT }}
                />
                <span style={{ position: "relative", display: "inline-flex", borderRadius: "50%", height: 8, width: 8, background: ACCENT }} />
              </span>
              Available for new opportunities
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              <h1 style={{
                fontSize: "clamp(3.5rem, 9vw, 6rem)",
                fontWeight: 900, color: "#fff", lineHeight: 0.95,
                letterSpacing: "-0.04em", margin: 0,
              }}>
                {PROFILE.firstName}
                <br />
                <span style={{
                  background: `linear-gradient(135deg, ${ACCENT}, #FFB199)`,
                  WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent",
                }}>
                  {PROFILE.lastName}
                </span>
              </h1>

              <p style={{ fontSize: "clamp(1.25rem, 2.5vw, 1.5rem)", fontWeight: 700, color: LIGHT_BLUE, marginTop: 20 }}>
                {PROFILE.role}
              </p>
              <p style={{ fontSize: 14, color: "rgba(255,255,255,0.4)", fontFamily: "monospace", marginTop: 8, letterSpacing: "0.05em" }}>
                {PROFILE.stack}
              </p>

              <p style={{
                marginTop: 32, fontSize: 18, color: "rgba(255,255,255,0.6)", lineHeight: 1.7,
                maxWidth: 520, marginLeft: isDesktop ? 0 : "auto", marginRight: isDesktop ? 0 : "auto",
              }}>
                {PROFILE.bio}
              </p>

              <div style={{
                display: "flex", flexWrap: "wrap", gap: 16, marginTop: 40,
                justifyContent: isDesktop ? "flex-start" : "center",
              }}>
                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    padding: "16px 32px", color: "#fff", borderRadius: 12,
                    fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.15em",
                    display: "flex", alignItems: "center", gap: 8, textDecoration: "none",
                    background: ACCENT, boxShadow: `0 10px 40px -10px ${ACCENT}aa`,
                    fontSize: 13,
                  }}
                >
                  Get In Touch
                  <ArrowRight size={18} />
                </motion.a>
                <motion.a
  href="/destiny-cv.pdf"
  download="Destiny_Anejukwo_Resume.pdf"
  whileHover={{ scale: 1.04 }}
  whileTap={{ scale: 0.97 }}
  style={{
    padding: "16px 32px", color: "#fff", borderRadius: 12,
    fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.15em",
    display: "flex", alignItems: "center", gap: 8, textDecoration: "none",
    border: "2px solid rgba(255,255,255,0.1)", background: "transparent",
    fontSize: 13,
  }}
>
  <Download size={18} />
  Resume
</motion.a>
              </div>
            </motion.div>
          </div>

          {/* VISUAL BLOCK */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            style={{ flex: 1, width: "100%", maxWidth: 420, margin: "0 auto", position: "relative" }}
          >
            <div style={{ position: "relative", aspectRatio: "1 / 1" }}>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                style={{ position: "absolute", inset: 0, borderRadius: "50%", border: `2px dashed ${ACCENT}55` }}
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                style={{ position: "absolute", inset: 24, borderRadius: "50%", border: "1px solid rgba(171,223,241,0.25)" }}
              />
              <div style={{
                position: "absolute", inset: 48, borderRadius: "50%", filter: "blur(40px)", opacity: 0.6,
                background: `radial-gradient(circle, ${ACCENT}66, transparent 70%)`,
              }} />
              <motion.div
                animate={{ y: [0, -14, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                style={{
                  position: "absolute", inset: 48, borderRadius: "50%", overflow: "hidden",
                  border: `4px solid ${ACCENT}`, boxShadow: `0 0 60px ${ACCENT}66`,
                }}
              >
                <img
                  src={PROFILE.avatar}
                  alt={PROFILE.firstName}
                  style={{ width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(1)", transition: "filter 0.7s" }}
                  onMouseEnter={e => e.currentTarget.style.filter = "grayscale(0)"}
                  onMouseLeave={e => e.currentTarget.style.filter = "grayscale(1)"}
                />
              </motion.div>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                style={{ position: "absolute", inset: 0 }}
              >
                <div style={{
                  position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)",
                  width: 16, height: 16, borderRadius: "50%", background: "#0EA5E9", boxShadow: "0 0 16px #0EA5E9",
                }} />
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={mounted ? { opacity: 1, y: [0, -10, 0] } : {}}
              transition={{ opacity: { delay: 0.6, duration: 0.6 }, y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 } }}
              style={{ position: "absolute", top: 16, right: 0, zIndex: 30 }}
            >
              <div style={{
                color: "#fff", padding: 16, borderRadius: 16, textAlign: "center", minWidth: 110,
                background: ACCENT, boxShadow: "0 20px 40px -10px rgba(0,0,0,0.4)",
              }}>
                <p style={{ fontSize: 24, fontWeight: 900, lineHeight: 1, margin: 0 }}>{PROFILE.yearsExp}</p>
                <p style={{ fontSize: 10, fontWeight: 500, opacity: 0.8, marginTop: 4, textTransform: "uppercase", letterSpacing: "0.1em" }}>Years Exp</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={mounted ? { opacity: 1, y: [0, 10, 0] } : {}}
              transition={{ opacity: { delay: 0.8, duration: 0.6 }, y: { duration: 4.5, repeat: Infinity, ease: "easeInOut" } }}
              style={{ position: "absolute", bottom: 8, left: 0, zIndex: 30 }}
            >
              <div style={{
                background: "rgba(0,0,0,0.4)", backdropFilter: "blur(20px)",
                border: "1px solid rgba(255,255,255,0.1)", padding: 16, borderRadius: 16,
                boxShadow: "0 20px 40px -10px rgba(0,0,0,0.4)",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                  <Sparkles size={11} style={{ color: ACCENT }} />
                  <p style={{ fontSize: 10, textTransform: "uppercase", color: "rgba(255,255,255,0.4)", letterSpacing: "0.15em", margin: 0 }}>Currently building</p>
                </div>
                <p style={{ fontSize: 14, fontWeight: 900, color: "#fff", margin: 0 }}>{PROFILE.currentlyBuilding}</p>
                <p style={{ fontSize: 12, color: ACCENT, margin: 0 }}>{PROFILE.currentlyBuildingSub}</p>
              </div>
            </motion.div>
          </motion.div>

        </div>

        {isDesktop && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 1 }}
            style={{
              position: "absolute", bottom: -8, left: "50%", transform: "translateX(-50%)",
              display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
            }}
          >
            <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.3em" }}>Scroll</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              style={{ width: 1, height: 32, background: "linear-gradient(to bottom, rgba(255,255,255,0.3), transparent)" }}
            />
          </motion.div>
        )}
      </div>
    </section>
  );
}
// Removed dangling motion.a elements that were causing Babel errors