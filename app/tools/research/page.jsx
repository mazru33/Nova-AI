"use client";

import { useState } from "react";

export default function ResearchTool() {
  const [input, setInput] = useState("");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleAnalyze(e) {
    e.preventDefault();
    if (!input.trim()) return;

    setLoading(true);
    setSummary("");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: `Summarize this text in bullet points:\n${input}`,
          mode: "research",
        }),
      });
      const data = await res.json();
      setSummary(data.reply);
    } catch (err) {
      setSummary("Server Error: Could not analyze input.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-start pt-16 px-4 bg-[#010a20] text-white">
      <h1 className="text-4xl font-bold mb-6">Futuristic Research Companion</h1>

      <form className="w-full max-w-2xl mb-6" onSubmit={handleAnalyze}>
        <textarea
          className="w-full p-4 rounded-lg bg-[#030f2a] border border-red-900 text-white placeholder-gray-400 focus:outline-none"
          placeholder="Paste text or a link here..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={6}
        />

        <button
          type="submit"
          className="mt-4 px-6 py-3 bg-red-600 hover:bg-red-700 rounded-lg font-medium transition"
        >
          {loading ? "Analyzing..." : "Analyze"}
        </button>
      </form>

      {summary && (
        <div className="w-full max-w-2xl bg-[#0a1220]/80 border border-red-900 rounded-xl p-6 shadow-xl backdrop-blur-md">
          <h2 className="text-xl font-semibold mb-2">Summary:</h2>
          <pre className="whitespace-pre-wrap">{summary}</pre>
        </div>
      )}
    </div>
  );
}
