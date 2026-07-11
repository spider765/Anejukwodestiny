import { useState } from "react";
import { motion } from "framer-motion";
import { Send, MessageCircle, Mail, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { sendEmail } from "../../services/emailService";
import Card from "../ui/Card";

const ACCENT = "#EF6C33";
const LIGHT_BLUE = "#ABDFF1";

const inputStyle = {
  background: "rgba(255,255,255,0.05)",
  border: "1px solid rgba(255,255,255,0.1)",
  padding: "16px",
  borderRadius: 12,
  color: "#fff",
  fontSize: 15,
  outline: "none",
  width: "100%",
  fontFamily: "inherit",
  transition: "border-color 0.2s, background 0.2s",
};

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null); // { type: 'success'|'error'|'loading', message: string }

  const handleChange = (field) => (e) =>
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));

  const handleFocus = (e) => (e.target.style.borderColor = ACCENT);
  const handleBlur = (e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "loading", message: "Transmitting..." });
    try {
      const res = await sendEmail(formData);
      setStatus({ type: "success", message: res?.message || "Message sent successfully." });
      setFormData({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus({
        type: "error",
        message: err?.message || "Transmission failed. Please try again or use a direct channel.",
      });
    }
  };

  return (
    <section
      id="contact"
      style={{
        position: "relative",
        padding: "120px 24px",
        background: "rgba(0,0,0,0.1)",
        overflow: "hidden",
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: 700,
          height: 700,
          transform: "translate(-50%, -50%)",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${ACCENT}11, transparent 70%)`,
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "relative",
          maxWidth: 1152,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr",
          gap: 48,
        }}
        className="contact-grid"
      >
        {/* ===== Left: Info ===== */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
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
            Get in touch
          </div>

          <h2
            style={{
              fontSize: "clamp(2.25rem, 5vw, 3rem)",
              fontWeight: 900,
              color: "#fff",
              marginBottom: 24,
              textTransform: "uppercase",
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
            }}
          >
            Initialize Contact
          </h2>

          <p style={{ color: LIGHT_BLUE, marginBottom: 32, fontSize: 16, lineHeight: 1.7, maxWidth: 460 }}>
            Ready to build the next generation of web systems? Drop a secure transmission or find me on encrypted channels.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 8 }}>
            <a
              href="mailto:destiny@aracnotech.com"
              style={{
                color: "#E1DDDB",
                display: "flex",
                alignItems: "center",
                gap: 12,
                fontSize: 15,
                textDecoration: "none",
                transition: "color 0.2s",
                width: "fit-content",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#E1DDDB")}
            >
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: "rgba(239,108,51,0.12)",
                  color: ACCENT,
                  flexShrink: 0,
                }}
              >
                <Mail size={16} />
              </span>
              destiny@aracnotech.com
            </a>

            <a
              href="https://wa.me/2348178486678"
              target="_blank"
              rel="noreferrer"
              style={{
                color: "#E1DDDB",
                display: "flex",
                alignItems: "center",
                gap: 12,
                fontSize: 15,
                textDecoration: "none",
                transition: "color 0.2s",
                width: "fit-content",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#E1DDDB")}
            >
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: "rgba(239,108,51,0.12)",
                  color: ACCENT,
                  flexShrink: 0,
                }}
              >
                <MessageCircle size={16} />
              </span>
              WhatsApp — Direct Line
            </a>
          </div>

          <motion.a
            href="https://wa.me/2348178486678"
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              marginTop: 28,
              background: ACCENT,
              color: "#fff",
              padding: "14px 28px",
              borderRadius: 12,
              fontWeight: 800,
              fontSize: 13,
              letterSpacing: "0.05em",
              textDecoration: "none",
              boxShadow: `0 10px 30px -8px ${ACCENT}aa`,
            }}
          >
            <MessageCircle size={16} />
            Direct WhatsApp Link
          </motion.a>
        </motion.div>

        {/* ===== Right: Form ===== */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <Card style={{ padding: 32 }}>
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <input
                type="text"
                placeholder="Name"
                required
                style={inputStyle}
                onFocus={handleFocus}
                onBlur={handleBlur}
                value={formData.name}
                onChange={handleChange("name")}
                disabled={status?.type === "loading"}
              />
              <input
                type="email"
                placeholder="Email"
                required
                style={inputStyle}
                onFocus={handleFocus}
                onBlur={handleBlur}
                value={formData.email}
                onChange={handleChange("email")}
                disabled={status?.type === "loading"}
              />
              <textarea
                placeholder="Message"
                rows={5}
                required
                style={{ ...inputStyle, resize: "vertical", minHeight: 120, fontFamily: "inherit" }}
                onFocus={handleFocus}
                onBlur={handleBlur}
                value={formData.message}
                onChange={handleChange("message")}
                disabled={status?.type === "loading"}
              />

              <motion.button
                type="submit"
                disabled={status?.type === "loading"}
                whileHover={status?.type !== "loading" ? { scale: 1.02 } : {}}
                whileTap={status?.type !== "loading" ? { scale: 0.98 } : {}}
                style={{
                  background: status?.type === "loading" ? "rgba(239,108,51,0.5)" : ACCENT,
                  color: "#fff",
                  padding: "16px",
                  borderRadius: 12,
                  fontWeight: 900,
                  textTransform: "uppercase",
                  letterSpacing: "0.2em",
                  fontSize: 13,
                  border: "none",
                  cursor: status?.type === "loading" ? "not-allowed" : "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 10,
                  transition: "background 0.2s",
                }}
              >
                {status?.type === "loading" ? (
                  <>
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      style={{ display: "flex" }}
                    >
                      <Loader2 size={16} />
                    </motion.span>
                    Transmitting...
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Transmit Message
                  </>
                )}
              </motion.button>

              {status && status.type !== "loading" && (
                <motion.p
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{
                    textAlign: "center",
                    fontSize: 13,
                    marginTop: 4,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 6,
                    color: status.type === "success" ? "#4ADE80" : "#F87171",
                  }}
                >
                  {status.type === "success" ? <CheckCircle size={14} /> : <AlertCircle size={14} />}
                  {status.message}
                </motion.p>
              )}
            </form>
          </Card>
        </motion.div>
      </div>

      {/* Responsive: two columns on larger screens */}
      <style>{`
        @media (min-width: 768px) {
          .contact-grid {
            grid-template-columns: 1fr 1fr !important;
            align-items: center;
          }
        }
      `}</style>
    </section>
  );
}