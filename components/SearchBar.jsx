'use client'

import { useState } from 'react';

export default function SearchBar({ onNewMessage }) {
  const [input, setInput] = useState('');

  const sendMessage = () => {
    if (!input.trim()) return;
    onNewMessage(input);
    setInput('');
  }

  return (
    <div className="flex gap-2">
      <input
        type="text"
        className="flex-1 p-2 rounded-lg bg-codeBg text-novaText focus:outline-none"
        placeholder="اكتب رسالتك..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
      />
      <button className="btn-neon" onClick={sendMessage}>Send</button>
    </div>
  )
}
