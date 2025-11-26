"use client";

import { useEffect, useState, useRef } from "react";

export default function Voice3500Controls({ onSend, speakingText, setSpeakingText }) {
  const [text, setText] = useState("");
  const [voiceList, setVoiceList] = useState([]);
  const [selectedVoice, setSelectedVoice] = useState(null);
  const audioRef = useRef();

  useEffect(() => {
    // populate voices
    function loadVoices() {
      const v = speechSynthesis.getVoices();
      setVoiceList(v);
      // try to choose a female-sounding voice if available
      const pref = v.find(voice => /female|zira|susan|sara|samantha|alva|victoria|amelie|alloy/i.test(voice.name + voice.lang));
      if (pref) setSelectedVoice(pref.name);
      else if (v[0]) setSelectedVoice(v[0].name);
    }

    loadVoices();
    if (typeof window !== "undefined") {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }, []);

  // speak text (with small sound fx)
  function speak(textToSpeak) {
    if (!textToSpeak) return;
    // small synth effect before speaking
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sine";
    o.frequency.value = 500;
    g.gain.value = 0.0001;
    o.connect(g);
    g.connect(ctx.destination);
    o.start();
    // ramp up then stop and then speech
    g.gain.linearRampToValueAtTime(0.02, ctx.currentTime + 0.05);
    g.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.28);
    setTimeout(() => {
      o.stop();
      // now speech
      const ut = new SpeechSynthesisUtterance(textToSpeak);
      if (selectedVoice) {
        const v = speechSynthesis.getVoices().find(x => x.name === selectedVoice);
        if (v) ut.voice = v;
      }
      ut.rate = 1;
      ut.pitch = 1.05;
      // prefer female-like higher pitch
      ut.onstart = () => {};
      ut.onend = () => {
        // small outro tone
        const ctx2 = new (window.AudioContext || window.webkitAudioContext)();
        const o2 = ctx2.createOscillator();
        const g2 = ctx2.createGain();
        o2.type = "sawtooth";
        o2.frequency.value = 430;
        g2.gain.value = 0.0001;
        o2.connect(g2);
        g2.connect(ctx2.destination);
        o2.start();
        g2.gain.linearRampToValueAtTime(0.03, ctx2.currentTime + 0.02);
        g2.gain.linearRampToValueAtTime(0.0001, ctx2.currentTime + 0.16);
        setTimeout(() => o2.stop(), 220);
      };
      speechSynthesis.speak(ut);
    }, 320);
  }

  // when speakingText changes from parent, auto speak
  useEffect(() => {
    if (speakingText) {
      speak(speakingText);
    }
  }, [speakingText]);

  async function handleSend(e) {
    e?.preventDefault();
    if (!text.trim()) return;
    // send to parent (which calls /api/chat)
    await onSend(text);
    // parent will update speakingText and then this component will speak it
    setText("");
  }

  return (
    <div>
      <form onSubmit={handleSend} className="flex flex-col gap-3">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={4}
          placeholder="Speak or type a question for Nova..."
          className="w-full p-3 rounded-md bg-[#050812] border border-red-800 text-white"
        />
        <div className="flex gap-2">
          <button type="submit" className="px-4 py-2 rounded-md bg-red-600 hover:bg-red-500">
            Send
          </button>
          <button
            type="button"
            onClick={() => {
              // quick demo phrase
              setText("Tell me about Nova College Hoofddorp for students.");
            }}
            className="px-3 py-2 rounded-md bg-zinc-700"
          >
            Demo
          </button>
          <select
            value={selectedVoice || ""}
            onChange={(e) => setSelectedVoice(e.target.value)}
            className="ml-auto bg-[#061021] border border-zinc-700 px-2 rounded"
          >
            {voiceList.length === 0 && <option>Loading voices...</option>}
            {voiceList.map((v) => (
              <option key={v.name} value={v.name}>
                {v.name} — {v.lang}
              </option>
            ))}
          </select>
        </div>
      </form>
    </div>
  );
}
