import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, X, Send, Loader2 } from "lucide-react";
import { askAI } from "../../services/aiService";

const ACCENT = "#EF6C33";
const NAVY = "#0C4A60";
const LIGHT_BLUE = "#ABDFF1";

const WELCOME = {
  role: "assistant",
  content: "Hey, I'm Aracno_AI. Ask me anything about Destiny's stack, projects, or experience.",
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([WELCOME]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSend = async () => {
    const trimmed = input.trim();
    if (!trimmed || loading) return;

    const userMsg = { role: "user", content: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const response = await askAI(trimmed);
      setMessages((prev) => [...prev, { role: "assistant", content: response }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Connection interrupted. Try again, or reach Destiny directly via the contact section.",
          error: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div style={{ position: "fixed", bottom: 24, right: 24, zIndex: 1000, fontFamily: "system-ui, sans-serif" }}>
      {/* Toggle button */}
      <motion.button
        onClick={() => setIsOpen((v) => !v)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        aria-label={isOpen ? "Close chat" : "Open chat"}
        style={{
          width: 60,
          height: 60,
          borderRadius: "50%",
          background: ACCENT,
          boxShadow: `0 10px 40px -10px ${ACCENT}aa`,
          border: "none",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          cursor: "pointer",
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={isOpen ? "close" : "open"}
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 90, opacity: 0 }}
            transition={{ duration: 0.2 }}
            style={{ display: "flex" }}
          >
            {isOpen ? <X size={24} /> : <Bot size={26} />}
          </motion.span>
        </AnimatePresence>
      </motion.button>

      {/* Chat panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            style={{
              position: "absolute",
              bottom: 76,
              right: 0,
              width: "min(340px, 90vw)",
              height: 480,
              background: `${NAVY}f2`,
              backdropFilter: "blur(24px)",
              border: "1px solid rgba(255,255,255,0.15)",
              borderRadius: 20,
              boxShadow: "0 30px 80px -20px rgba(0,0,0,0.6)",
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
            }}
          >
            {/* Header */}
            <div
              style={{
                background: "rgba(255,255,255,0.05)",
                padding: "16px 18px",
                borderBottom: "1px solid rgba(255,255,255,0.1)",
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <span style={{ position: "relative", display: "flex", width: 8, height: 8 }}>
                <motion.span
                  animate={{ scale: [1, 2.2], opacity: [0.6, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
                  style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "#4ADE80" }}
                />
                <span style={{ position: "relative", width: 8, height: 8, borderRadius: "50%", background: "#4ADE80" }} />
              </span>
              <span
                style={{
                  fontWeight: 800,
                  fontSize: 11,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: LIGHT_BLUE,
                }}
              >
                Aracno_AI v1.0.4
              </span>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              style={{
                flex: 1,
                overflowY: "auto",
                padding: 16,
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              {messages.map((m, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    justifyContent: m.role === "user" ? "flex-end" : "flex-start",
                  }}
                >
                  <div
                    style={{
                      maxWidth: "80%",
                      padding: "10px 14px",
                      borderRadius: 16,
                      fontSize: 13,
                      lineHeight: 1.6,
                      ...(m.role === "user"
                        ? {
                            background: ACCENT,
                            color: "#fff",
                            borderTopRightRadius: 4,
                          }
                        : {
                            background: m.error ? "rgba(248,113,113,0.1)" : "rgba(255,255,255,0.08)",
                            color: m.error ? "#F87171" : LIGHT_BLUE,
                            border: `1px solid ${m.error ? "rgba(248,113,113,0.25)" : "rgba(255,255,255,0.08)"}`,
                            borderTopLeftRadius: 4,
                          }),
                    }}
                  >
                    {m.content}
                  </div>
                </div>
              ))}

              {loading && (
                <div style={{ display: "flex", justifyContent: "flex-start" }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      padding: "10px 14px",
                      borderRadius: 16,
                      borderTopLeftRadius: 4,
                      background: "rgba(255,255,255,0.08)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      fontSize: 12,
                      color: LIGHT_BLUE,
                    }}
                  >
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      style={{ display: "flex" }}
                    >
                      <Loader2 size={13} />
                    </motion.span>
                    Thinking...
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div
              style={{
                padding: 14,
                background: "rgba(255,255,255,0.05)",
                borderTop: "1px solid rgba(255,255,255,0.08)",
                display: "flex",
                gap: 8,
              }}
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={loading}
                placeholder="Ask about systems..."
                style={{
                  flex: 1,
                  background: "rgba(0,0,0,0.25)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 10,
                  padding: "10px 12px",
                  fontSize: 13,
                  color: "#fff",
                  outline: "none",
                }}
                onFocus={(e) => (e.target.style.borderColor = ACCENT)}
                onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
              />
              <motion.button
                onClick={handleSend}
                disabled={loading || !input.trim()}
                whileHover={!loading && input.trim() ? { scale: 1.05 } : {}}
                whileTap={!loading && input.trim() ? { scale: 0.95 } : {}}
                style={{
                  background: loading || !input.trim() ? "rgba(239,108,51,0.4)" : ACCENT,
                  border: "none",
                  borderRadius: 10,
                  width: 40,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                  cursor: loading || !input.trim() ? "not-allowed" : "pointer",
                  flexShrink: 0,
                }}
              >
                <Send size={15} />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}