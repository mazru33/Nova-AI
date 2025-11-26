"use client";
import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import rehypeRaw from "rehype-raw";

import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";





export default function Home() {
  const [messages, setMessages] = useState([
    { role: "assistant", text: "Welcome to Nova AI. How can I assist you?" },
  ]);
  const [mode, setMode] = useState("chat"); // chat | code
  const [input, setInput] = useState("");
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const arr = Array.from({ length: 24 }).map(() => ({
      top: Math.random() * 95,
      left: Math.random() * 95,
      delay: Math.random() * 5,
    }));
    setParticles(arr);
  }, []);

  async function sendMessage(e) {
    e?.preventDefault();
    if (!input.trim()) return;

    const userMessage = input;
    setMessages((m) => [...m, { role: "user", text: userMessage }]);
    setInput("");

    // إضافة رسالة مؤقتة أثناء معالجة الـ API
    setMessages((m) => [...m, { role: "assistant", text: "Processing..." }]);

    try {
      // استدعاء API
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage, mode }),
      });
      const data = await res.json();

      // تحديث الرد الحقيقي
      setMessages((m) => [
        ...m.slice(0, -1), // إزالة "Processing..."
        { role: "assistant", text: data.reply },
      ]);
    } catch (err) {
      setMessages((m) => [
        ...m.slice(0, -1),
        { role: "assistant", text: "Server Error: Could not reach AI." },
      ]);
    }
  }

  return (
    <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
      <div className="panel" style={{ position: "relative" }}>
        <div aria-hidden="true">
          {particles.map((p, i) => (
            <div
              key={i}
              className="particle"
              style={{
                top: `${p.top}%`,
                left: `${p.left}%`,
                animationDelay: `${p.delay}s`,
              }}
            />
          ))}
        </div>

        <div className="mode-switch" role="tablist" aria-label="Mode switch">
          <button
            className={`mode-btn ${mode === "chat" ? "active" : ""}`}
            onClick={() => setMode("chat")}
          >
            Chat Mode
          </button>
          <button
            className={`mode-btn ${mode === "code" ? "active" : ""}`}
            onClick={() => setMode("code")}
          >
            Code Helper
          </button>
       
       <button
            className={`mode-btn ${mode === "cyber" ? "active" : ""}`}
            onClick={() => setMode("cyber")}
          >
            CyberSecurity
          </button>

<button
  className="mode-btn"
  onClick={() => window.location.href = "/voice"}
>
  Voice AI
</button>

   

<a href="/nova">
  <button className="mode-btn">Nova Students</button>
</a>

     
        </div>

        <div className="messages" role="log" aria-live="polite">
      

{messages.map((m, i) => (
  <div
    key={i}
    className={`chat-bubble ${
      m.role === "assistant" ? "assistant-bubble" : "user-bubble"
    }`}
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

        {mode === "code" && (
          <div className="code-box" aria-label="Code Helper Output">
            <strong>Code Helper:</strong>
            <div style={{ marginTop: 8 }}>
              Paste code or describe a problem, and Nova AI will explain or suggest fixes.
            </div>
          </div>
        )}


        <form className="input-row" onSubmit={sendMessage}>
          <input
            className="text-input"
            placeholder={
              mode === "chat"
                ? "Type your message..."
                : "Describe your code problem..."
            }
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit" className="send-btn">
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
