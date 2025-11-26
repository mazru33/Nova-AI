"use client";

export default function VoiceMode({ message }) {
  if (!message) return null;

  const speak = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US"; // Change to "ar-SA" for Arabic
    utterance.rate = 1;
    speechSynthesis.speak(utterance);
  };

  // Speak whenever the message changes
  React.useEffect(() => {
    speak(message);
  }, [message]);

  return null; // This component doesn't render anything
}
