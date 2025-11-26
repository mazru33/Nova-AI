'use client'

export default function ChatBubble({ message }) {
  const isUser = message.role === 'user';

  return (
    <div className={`chat-bubble p-4 rounded-xl max-w-[80%] ${isUser ? 'bg-novaPink self-end text-white' : 'bg-codeBg text-novaText self-start'}`}>
      {message.text}
    </div>
  )
}
