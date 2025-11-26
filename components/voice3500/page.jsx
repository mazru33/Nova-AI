"use client";
import { useState, useRef } from "react";
import FaceCanvas from "../../components/FaceCanvas";

export default function Voice3500() {
  const [messages, setMessages] = useState([{ role: "assistant", text: "Hello! I am your AI from the future." }]);
  const [input, setInput] = useState("");
  const [isTalking, setIsTalking] = useState(false);

  const chatRef = useRef();

  async function sendMessage(e) {
    e.preventDefault();
    if (!input) return;

    const userMessage = input;
    setMessages([...messages, { role: "user", text: userMessage }]);
    setInput("");
    setMessages((prev) => [...prev, { role: "assistant", text: "Processing..." }]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage, mode: "voice" }),
      });
      const data = await res.json();
      setMessages((prev) => [...prev.slice(0,-1), { role: "assistant", text: data.reply }]);

      // TTS example (replace with AI voice API for female futuristic voice)
      const utterance = new SpeechSynthesisUtterance(data.reply);
      utterance.voice = speechSynthesis.getVoices().find(v => v.name.includes("Female")) || null;
      utterance.pitch = 1.2;
      utterance.rate = 1;
      setIsTalking(true);
      utterance.onend = () => setIsTalking(false);
      speechSynthesis.speak(utterance);

    } catch (err) {
      setMessages(prev => [...prev.slice(0,-1), { role: "assistant", text: "Server Error." }]);
    }
  }

  return (
    <div style={{ backgroundColor: "#0c0015", minHeight: "100vh", color: "#fff", display:"flex", flexDirection:"column", alignItems:"center", padding:"20px" }}>
      <div style={{ width:"100%", maxWidth: 800, flex:1 }}>
        <FaceCanvas isTalking={isTalking} />
      </div>

      <div style={{ width:"100%", maxWidth: 800, marginTop: 20 }}>
        <div style={{ maxHeight: 300, overflowY:"auto", marginBottom:10 }}>
          {messages.map((m,i) => (
            <div key={i} style={{ margin:5, padding:8, borderRadius:10, backgroundColor: m.role==="assistant"?"#440022":"#222", color:"#fff" }}>
              {m.text}
            </div>
          ))}
        </div>
        <form onSubmit={sendMessage} style={{ display:"flex", gap:10 }}>
          <input value={input} onChange={e=>setInput(e.target.value)} style={{ flex:1, padding:10, borderRadius:10, border:"none", background:"#222", color:"#fff" }} placeholder="Type message..." />
          <button type="submit" style={{ padding:"10px 20px", borderRadius:10, background:"#ff0055", color:"#fff", fontWeight:"bold", cursor:"pointer" }}>Send</button>
        </form>
        <a href="/" style={{ display:"block", marginTop:15, textAlign:"center" }}>
          <button style={{ padding:"10px 20px", borderRadius:10, background:"#5500ff", color:"#fff", fontWeight:"bold", cursor:"pointer" }}>Back to Nova AI</button>
        </a>
      </div>
    </div>
  );
}
