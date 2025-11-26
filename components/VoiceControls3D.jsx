"use client";
import { useEffect, useRef, useState } from "react";

export default function VoiceControls3D({ onSend, onSpeak, voices, selectedVoice, setSelectedVoice }) {
  const [input, setInput] = useState("");
  const recognitionRef = useRef(null);

  useEffect(() => {
    // prepare speech recognition (if available)
    if (typeof window === "undefined") return;
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;
    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.onresult = (e) => {
      const text = e.results[0][0].transcript;
      setInput(text);
      // automatically send
      handleSend(text);
    };
    recognitionRef.current = recognition;
  }, []);

  function startListening() {
    if (!recognitionRef.current) return;
    recognitionRef.current.start();
  }

  function handleSend(txt) {
    const t = (txt !== undefined) ? txt : input;
    if (!t || !t.trim()) return;
    if (onSend) onSend(t);
    setInput("");
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <div style={{ display: "flex", gap: 8 }}>
        <input value={input} onChange={(e)=>setInput(e.target.value)} placeholder="Say or type..." style={{flex:1, padding:10, borderRadius:8, border:"1px solid rgba(255,255,255,0.06)", background:"#050617", color:"#fff"}} />
        <button onClick={()=> handleSend()} className="btn-primary">Send</button>
        <button onClick={startListening} className="btn-ghost">🎙️ Speak</button>
      </div>

      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <label style={{ color: "#e6d4ff" }}>Voice:</label>
        <select value={selectedVoice?.name || ""} onChange={(e)=>{
          const v = voices.find(v=>v.name === e.target.value);
          if (v) setSelectedVoice(v);
        }} style={{ padding:8, borderRadius:8, background:"#06061a", color:"#fff", border:"1px solid rgba(255,255,255,0.06)" }}>
          {voices.map((v,i)=> <option key={i} value={v.name}>{v.name}</option>)}
        </select>
        <button onClick={()=> onSpeak && onSpeak("Hello, I am Nova AI. Welcome!")} className="btn-ghost">Play Demo</button>
      </div>
    </div>
  );
}
