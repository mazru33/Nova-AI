"use client";

import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
export default function NovaPage() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { role: "assistant", text: "🎓 Welcome to Nova Students Assistant — Ask anything about opleidingen, rooster, stages…" },
  ]);
  const [loading, setLoading] = useState(false);

  // Ref لمنطقة الرسائل (عشان auto-scroll)
  const chatRef = useRef(null);

  // تحميل model-viewer
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.customElements.get("model-viewer")) return;

    const s = document.createElement("script");
    s.type = "module";
    s.src = "https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js";
    document.head.appendChild(s);
  }, []);

  // ❗ Auto Scroll to bottom
  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages]);

  async function sendMsg(e) {
    e?.preventDefault();
    if (!input.trim() || loading) return;

    const user = input.trim();
    setInput("");
    setMessages((m) => [...m, { role: "user", text: user }]);
    setMessages((m) => [...m, { role: "assistant", text: "⏳ Processing..." }]);

    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: user, mode: "nova" }),
      });

      const data = await res.json();
      const reply = data?.reply || "⚠️ No reply received.";

      setMessages((m) => [...m.slice(0, -1), { role: "assistant", text: reply }]);
    } catch (err) {
      setMessages((m) => [...m.slice(0, -1), { role: "assistant", text: "Server Error: Could not reach AI." }]);
    }

    setLoading(false);
  }

  return (
    <div style={styles.wrapper}>
      <div style={styles.backgroundGlow} />

      {/* HEADER */}
      <header style={styles.header}>
        <div style={styles.brand}>
          <div style={styles.logoOrb} />
          <div>
            <div style={styles.title}>NOVA STUDENTS</div>
            <div style={styles.subtitle}>Hoofddorp — Student Assistant</div>
          </div>
        </div>

        <a href="/" style={{ textDecoration: "none" }}>
          <button style={styles.backBtn}>← Back to Nova AI</button>
        </a>
      </header>

      <main style={styles.main}>

        {/* CHAT SIDE */}
        <section style={styles.chatColumn}>
          <div ref={chatRef} style={styles.chatBox}>
            {messages.map((m, i) => (
              <div
                key={i}
                style={{
                  ...styles.msg,
                  ...(m.role === "assistant" ? styles.assistantMsg : styles.userMsg),
                }}
              >
       
<ReactMarkdown
  remarkPlugins={[remarkGfm]}
  rehypePlugins={[rehypeRaw]}
  components={{
    code({node, inline, className, children, ...props}) {
      return (
        <code
          className={`bg-[#1a1a1a] text-red-400 px-1 py-0.5 rounded font-mono ${inline ? "inline" : "block"}`}
          {...props}
        >
          {children}
        </code>
      );
    },
    li({node, ...props}) {
      return <li className="ml-4 list-disc text-red-300" {...props} />;
    },
    strong({node, ...props}) {
      return <strong className="text-red-500 font-semibold" {...props} />;
    },
  }}
>
  {m.text}
</ReactMarkdown>



              </div>
            ))}
          </div>

          <form onSubmit={sendMsg} style={styles.inputRow}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about opleidingen, rooster, stage…"
              style={styles.input}
            />
            <button type="submit" style={styles.sendBtn}>
              {loading ? "Sending…" : "Send"}
            </button>
          </form>
        </section>

        {/* RIGHT SIDE */}
        <aside style={styles.rightColumn}>
          <div style={styles.modelCard}>
            <model-viewer
              src="https://modelviewer.dev/shared-assets/models/Astronaut.glb"
              auto-rotate
              camera-controls
              style={{ width: "100%", height: "300px", borderRadius: 12 }}
            />
            <div style={styles.modelFooter}>
              <div style={{ color: "#FFD2D2" }}>Nova Avatar</div>
              <button
                style={styles.holoBtn}
                onClick={() =>
                  setMessages((m) => [
                    ...m,
                    { role: "assistant", text: "ℹ️ Tip: Type 'opleidingen' to get full list." },
                  ])
                }
              >
                Quick Tip
              </button>
            </div>
          </div>

          <div style={styles.infoCard}>
            <h3 style={{ margin: 0 }}>Student Essentials</h3>
            <ul>
              <li>Opleidingen info</li>
              <li>Roosters & schedules</li>
              <li>Stage help & CV tips</li>
              <li>Nova Hoofddorp location guides</li>
            </ul>
          </div>
        </aside>

      </main>

      <footer style={styles.footer}>
        © Nova Students Assistant • Nova College
      </footer>
    </div>
  );
}

/* FIXED + RESPONSIVE STYLE */
const styles = {
  wrapper: {
    minHeight: "100vh",
    background: "linear-gradient(180deg, #0b0002, #15000a)",
    padding: "20px",
    boxSizing: "border-box",
  },

  backgroundGlow: {
    position: "absolute",
    left: "-10%",
    top: "-20%",
    width: "140%",
    height: "60vh",
    background:
      "radial-gradient(circle at 20% 20%, rgba(255,30,30,0.12), transparent 30%)",
    filter: "blur(60px)",
    zIndex: 0,
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: 16,
    position: "relative",
    zIndex: 2,
  },

  brand: { display: "flex", alignItems: "center", gap: 12 },

  logoOrb: {
    width: 48,
    height: 48,
    borderRadius: "50%",
    background: "conic-gradient(#ff2d2d, #ff00a6, #7a00ff)",
    boxShadow: "0 0 20px #ff0044",
  },

  title: { fontSize: 22, fontWeight: 800, color: "#ffbdbd" },
  subtitle: { fontSize: 12, color: "#ffb0b0" },

  backBtn: {
    padding: "8px 12px",
    background: "rgba(120,0,0,0.3)",
    border: "1px solid rgba(255,0,0,0.4)",
    color: "#ffecec",
    borderRadius: 10,
    fontWeight: 700,
    cursor: "pointer",
  },

  main: {
    display: "flex",
    gap: 20,
    alignItems: "flex-start",
  },

  /* Responsive */
  '@media(max-width: 900px)': {
    main: { flexDirection: "column" },
  },

  chatColumn: { flex: 1 },

  chatBox: {
    background: "rgba(30,0,0,0.35)",
    borderRadius: 12,
    padding: 12,
    minHeight: "50vh",
    maxHeight: "60vh",
    overflowY: "auto",
  },

  msg: {
    padding: 10,
    borderRadius: 10,
    marginBottom: 8,
    maxWidth: "80%",
  },

  assistantMsg: {
    background: "rgba(255,60,60,0.12)",
    color: "#ffdede",
  },

  userMsg: {
    background: "rgba(255,150,150,0.12)",
    color: "white",
    marginLeft: "auto",
  },

  inputRow: {
    display: "flex",
    gap: 8,
    marginTop: 10,
  },

  input: {
    flex: 1,
    padding: 10,
    borderRadius: 10,
    background: "rgba(20,0,0,0.5)",
    border: "1px solid rgba(255,0,0,0.2)",
    color: "white",
  },

  sendBtn: {
    padding: "10px 16px",
    background: "linear-gradient(#ff2e2e,#b30000)",
    border: "none",
    borderRadius: 10,
    color: "white",
    fontWeight: 700,
    cursor: "pointer",
  },

  rightColumn: {
    width: 320,
    display: "flex",
    flexDirection: "column",
    gap: 14,
  },

  modelCard: {
    padding: 12,
    borderRadius: 12,
    background: "rgba(30,0,0,0.45)",
    border: "1px solid rgba(255,0,0,0.1)",
  },

  modelFooter: {
    display: "flex",
    justifyContent: "space-between",
    color: "white",
    marginTop: 8,
  },

  holoBtn: {
    padding: "6px 10px",
    borderRadius: 8,
    border: "1px solid rgba(255,0,100,0.3)",
    background: "transparent",
    color: "#ffdede",
    cursor: "pointer",
  },

  infoCard: {
    background: "rgba(40,0,0,0.45)",
    padding: 12,
    borderRadius: 12,
    border: "1px solid rgba(255,0,0,0.1)",
    color: "#ffbcbc",
  },

  footer: {
    textAlign: "center",
    color: "#ffbdbd",
    marginTop: 20,
  },
};
