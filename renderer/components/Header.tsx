import React from 'react'

interface HeaderProps {
  onNewChat: () => void
}

const Header: React.FC<HeaderProps> = ({ onNewChat }) => {
  return (
    <header className="bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 bg-[length:200%_100%] animate-[gradient_15s_ease_infinite] px-6 py-4 shadow-lg relative overflow-hidden">
      <style>
        {`
          @keyframes gradient {
            0%, 100% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
          }
        `}
      </style>
      <div className="flex items-center justify-between relative z-10">
        <div className="flex items-center space-x-3">
          <div className="text-2xl font-bold bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg shadow-lg">
            🦉 OwlCursor
          </div>
          <div className="text-sm text-white/80 font-medium">
            AI Coding Assistant
          </div>
        </div>
        <button
          onClick={onNewChat}
          className="px-4 py-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg text-white font-medium transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          + New Chat
        </button>
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 via-blue-500/20 to-cyan-500/20 animate-pulse"></div>
    </header>
  )
}

export default Header

