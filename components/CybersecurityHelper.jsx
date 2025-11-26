"use client";

export default function CybersecurityHelper({ input }) {
  return (
    <div className="w-full bg-[#0a1220]/80 border border-red-900 rounded-xl p-4 mt-4 text-white">
      <h2 className="text-lg font-bold mb-2">Cybersecurity Helper</h2>
      <p>
        Paste any suspicious code or input here and Nova AI will analyze it for potential security issues.
      </p>
      <div className="mt-2 p-2 bg-[#050a14] rounded">
        {input || "No input yet..."}
      </div>
    </div>
  );
}
