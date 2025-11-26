'use client'

import { useState } from 'react';

export default function CodeHelper() {
  const [code, setCode] = useState('');
  const [output, setOutput] = useState('');

  const runCode = () => {
    try {
      // Very simple JS eval for demonstration
      // ⚠️ Only for local/testing, not production!
      const result = eval(code);
      setOutput(result);
    } catch (err) {
      setOutput(err.message);
    }
  }

  return (
    <div className="code-box mt-6">
      <textarea
        className="w-full bg-codeBg text-novaText p-2 rounded-md mb-2"
        rows={6}
        placeholder="اكتب الكود هنا..."
        value={code}
        onChange={(e) => setCode(e.target.value)}
      />
      <button className="btn-neon mb-2" onClick={runCode}>Run Code</button>
      <pre className="bg-[#111] p-2 rounded-md text-white">{output}</pre>
    </div>
  )
}
