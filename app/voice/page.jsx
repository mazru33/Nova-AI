"use client";

import { useState, useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { motion } from "framer-motion";

export default function VoiceAI() {
  const [messages, setMessages] = useState([
    { role: "assistant", text: "Hello! I am your futuristic AI assistant." },
  ]);
  const [input, setInput] = useState("");
  const chatRef = useRef(null);

  // نجوم متحركة
  const [stars, setStars] = useState([]);
  useEffect(() => {
    const arr = Array.from({ length: 50 }).map(() => ({
      top: Math.random() * 100,
      left: Math.random() * 100,
      size: Math.random() * 2 + 1,
      delay: Math.random() * 5,
    }));
    setStars(arr);
  }, []);

  // =========================
  // دالة تشغيل الصوت (السليمة)
  // =========================
  async function speak(text) {
    try {
      const res = await fetch("/api/voice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      if (!res.ok) {
        console.error("Voice Error:", await res.text());
        return;
      }

      const audioData = await res.arrayBuffer();
      const blob = new Blob([audioData], { type: "audio/mpeg" });
      const url = URL.createObjectURL(blob);

      const audio = new Audio(url);
      audio.play();

      // تأثير الإضاءة أثناء الكلام
      audio.addEventListener("play", () => {
        document.querySelectorAll(".assistant-bubble").forEach((b) => {
          b.style.boxShadow = "0 0 20px #ff00aa, 0 0 40px #ff00aa";
        });
      });

      audio.addEventListener("ended", () => {
        document.querySelectorAll(".assistant-bubble").forEach((b) => {
          b.style.boxShadow = "none";
        });
      });
    } catch (err) {
      console.error("Voice error:", err);
    }
  }

  // إرسال رسالة
  async function sendMessage(e) {
    e?.preventDefault();
    if (!input.trim()) return;

    const userMessage = input;
    setMessages((m) => [...m, { role: "user", text: userMessage }]);
    setInput("");

    // مؤقت "..."
    setMessages((m) => [...m, { role: "assistant", text: "..." }]);

    try {
      // طلب الدردشة من API
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage, mode: "voice" }),
      });

      const data = await res.json();
      const reply = data.reply || "Sorry, no response.";

      // إزالة "..." وإضافة الرد الحقيقي
      setMessages((m) => [...m.slice(0, -1), { role: "assistant", text: reply }]);

      // تشغيل الصوت هنا (الدالة الصحيحة)
      speak(reply);

    } catch (err) {
      console.error(err);
      setMessages((m) => [
        ...m.slice(0, -1),
        { role: "assistant", text: "Server Error: Could not reach AI." },
      ]);
    }
  }

  // تمرير الشاشة لأسفل عند وصول رسالة جديدة
  useEffect(() => {
    chatRef.current?.scrollTo({
      top: chatRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages]);

  return (
    <div className="voice-ai-screen">
      {/* نجوم */}
      {stars.map((s, i) => (
        <div
          key={i}
          className="star"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}

      <div className="chat-container">
        <div className="chat-box" ref={chatRef}>
          {messages.map((m, i) => (
            <motion.div
              key={i}
              className={`chat-bubble ${
                m.role === "assistant"
                  ? "assistant-bubble"
                  : "user-bubble"
              }`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {m.text}
              </ReactMarkdown>
            </motion.div>
          ))}
        </div>

        <form className="input-row" onSubmit={sendMessage}>
          <input
            className="text-input"
            placeholder="Talk or type..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit" className="send-btn">Send</button>
        </form>

        <button
          className="back-btn"
          onClick={() => (window.location.href = "/")}
        >
          Back to Nova AI
        </button>
      </div>

      {/* CSS */}
      <style jsx>{`
        .voice-ai-screen {
          position: relative;
          width: 100%;
          min-height: 100vh;
          background: linear-gradient(180deg, #0a001f 0%, #000000 100%);
          overflow: hidden;
          padding: 20px;
        }
        .star {
          position: absolute;
          background: white;
          border-radius: 50%;
          animation: twinkle 3s infinite alternate;
        }
        @keyframes twinkle {
          from {
            opacity: 0.3;
            transform: scale(0.5);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .chat-container {
          max-width: 600px;
          margin: auto;
          display: flex;
          flex-direction: column;
        }
        .chat-box {
          flex: 1;
          overflow-y: auto;
          margin-bottom: 10px;
          padding: 10px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 15px;
        }
        .chat-bubble {
          padding: 10px 15px;
          border-radius: 20px;
          margin-bottom: 10px;
          max-width: 80%;
          word-wrap: break-word;
        }
        .assistant-bubble {
          background: rgba(255, 0, 150, 0.2);
          color: #ff0096;
          align-self: flex-start;
          transition: box-shadow 0.3s;
        }
        .user-bubble {
          background: rgba(0, 150, 255, 0.2);
          color: #00bfff;
          align-self: flex-end;
        }
        .input-row {
          display: flex;
          gap: 10px;
        }
        .text-input {
          flex: 1;
          padding: 10px;
          border-radius: 15px;
          border: none;
          background: rgba(255, 255, 255, 0.05);
          color: white;
        }
        .text-input:focus {
          outline: none;
        }
        .send-btn {
          padding: 10px 20px;
          border-radius: 15px;
          border: none;
          background: #ff00aa;
          color: white;
          cursor: pointer;
          transition: 0.3s;
        }
        .send-btn:hover {
          background: #ff66cc;
        }
        .back-btn {
          margin-top: 10px;
          padding: 10px 20px;
          border-radius: 15px;
          border: none;
          background: #6600ff;
          color: white;
          cursor: pointer;
          transition: 0.3s;
        }
        .back-btn:hover {
          background: #9900ff;
        }
      `}</style>
    </div>
  );
}
