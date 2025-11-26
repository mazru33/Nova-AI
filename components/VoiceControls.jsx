'use client'

import { useEffect } from 'react';

export default function VoiceControls({ onResult }) {
  useEffect(() => {
    if (!('webkitSpeechRecognition' in window)) return;

    const recognition = new webkitSpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-US";

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      onResult(transcript);
    }

    window.startVoice = () => recognition.start();
  }, [onResult]);

  return (
    <button className="btn-neon mt-2" onClick={() => window.startVoice?.()}>🎤 Voice</button>
  )
}
