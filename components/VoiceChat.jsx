"use client";
import { useState, useEffect, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Html, useGLTF } from "@react-three/drei";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { motion } from "framer-motion";

export default function VoiceChat() {
  const [messages, setMessages] = useState([
    { role: "assistant", text: "Welcome to Nova Voice AI. How can I assist you today?" },
  ]);
  const [input, setInput] = useState("");
  const [isTalking, setIsTalking] = useState(false);
  const chatRef = useRef();

  // تمرير الرسائل تلقائيًا
  useEffect(() => {
    chatRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function sendMessage(e) {
    e?.preventDefault();
    if (!input.trim()) return;

    const userMessage = input;
    setMessages((m) => [...m, { role: "user", text: userMessage }]);
    setInput("");

    setMessages((m) => [...m, { role: "assistant", text: "Processing..." }]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage, mode: "voice" }),
      });
      const data = await res.json();

      const reply = data.reply || "Sorry, I couldn't process your request.";

      setMessages((m) => [...m.slice(0, -1), { role: "assistant", text: reply }]);

      // نطق الصوت
      const voiceRes = await fetch("/api/voice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: reply }),
      });
      const voiceData = await voiceRes.json();
      const audio = new Audio(voiceData.url);
      audio.play();
      setIsTalking(true);
      audio.onended = () => setIsTalking(false);

    } catch (err) {
      setMessages((m) => [...m.slice(0, -1), { role: "assistant", text: "Server error." }]);
    }
  }

  return (
    <div className="absolute inset-0 flex flex-col justify-end items-center px-8 py-12">
      {/* 3D Robot */}
      <Canvas className="absolute inset-0">
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <RobotModel />
        <OrbitControls enableZoom={false} />
      </Canvas>

      {/* Chat Box */}
      <div className="w-full max-w-xl bg-black/80 rounded-xl p-6 space-y-4 backdrop-blur-md text-white">
        {messages.map((m, i) => (
          <motion.div
            key={i}
            className={`p-3 rounded-lg ${m.role === "assistant" ? "bg-purple-800/60" : "bg-blue-800/60"} font-mono`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{m.text}</ReactMarkdown>
          </motion.div>
        ))}

        <form onSubmit={sendMessage} className="flex mt-4 gap-2">
          <input
            className="flex-1 bg-black/40 border border-purple-600 rounded-lg px-4 py-2 text-white"
            placeholder="Type or speak..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button className="px-4 py-2 bg-neon-red rounded-lg hover:brightness-125 transition font-bold">
            Send
          </button>
        </form>
      </div>
    </div>
  );
}

// 3D Robot Component
function RobotModel() {
  const { scene } = useGLTF("/models/robot.glb");
  return <primitive object={scene} scale={1.2} position={[0, -1, 0]} />;
}
