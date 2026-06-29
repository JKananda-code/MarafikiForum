'use client'
import { useChat } from 'ai/react'

export default function Chatbot() {
  const { messages, input, handleInputChange, handleSubmit } = useChat()

  return (
    <div className="fixed bottom-4 right-4 w-96 bg-white border rounded-lg shadow-xl">
      <div className="bg-green-700 text-white p-3 rounded-t-lg font-semibold">MarafikiBot</div>
      <div className="h-80 overflow-y-auto p-3 space-y-2">
        {messages.map(m => (
          <div key={m.id} className={m.role === 'user'? 'text-right' : 'text-left'}>
            <span className={`inline-block p-2 rounded ${m.role === 'user'? 'bg-green-100' : 'bg-gray-100'}`}>
              {m.content}
            </span>
          </div>
        ))}
      </div>
      <form onSubmit={handleSubmit} className="p-3 border-t">
        <input
          value={input}
          onChange={handleInputChange}
          placeholder="Ask about jobs in Canada..."
          className="w-full border rounded px-3 py-2"
        />
      </form>
    </div>
  )
}