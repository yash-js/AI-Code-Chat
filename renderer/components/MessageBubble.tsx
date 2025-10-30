import React from 'react'
import CodeBlock from './CodeBlock'
import { Message } from '../App'

interface MessageBubbleProps {
  message: Message
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUser = message.role === 'user'

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[85%] rounded-lg px-4 py-3 ${
          isUser
            ? 'bg-blue-600 text-white'
            : 'bg-dark-700 text-gray-100 border border-dark-600'
        }`}
      >
        {isUser ? (
          <div className="whitespace-pre-wrap break-words">{message.content}</div>
        ) : (
          <div className="whitespace-pre-wrap break-words">
            <CodeBlock content={message.content} />
          </div>
        )}
      </div>
    </div>
  )
}

export default MessageBubble

