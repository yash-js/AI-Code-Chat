import React from 'react'
import MessageBubble from './MessageBubble'
import { Message } from '../App'

interface ChatWindowProps {
  messages: Message[]
  isLoading: boolean
}

const ChatWindow: React.FC<ChatWindowProps> = ({ messages, isLoading }) => {
  return (
    <div className="flex-1 overflow-y-auto px-6 py-4 scrollbar-hide">
      <div className="max-w-4xl mx-auto space-y-6">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-gray-400">
            <div className="text-6xl mb-4">🦉</div>
            <div className="text-xl font-semibold mb-2">Welcome to OwlCursor</div>
            <div className="text-sm">Start a conversation with your AI coding assistant</div>
          </div>
        )}
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}
        {isLoading && (
          <div className="flex items-center space-x-2 text-gray-400">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            <span className="ml-2">Thinking...</span>
          </div>
        )}
      </div>
    </div>
  )
}

export default ChatWindow

