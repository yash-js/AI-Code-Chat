import React, { useState } from 'react'
import hljs from 'highlight.js'
import 'highlight.js/styles/github-dark.css'

interface CodeBlockProps {
  content: string
}

const CodeBlock: React.FC<CodeBlockProps> = ({ content }) => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null)

  const extractCodeBlocks = (text: string) => {
    const codeBlockRegex = /```(\w+)?\n?([\s\S]*?)```/g
    const parts: Array<{ type: 'text' | 'code'; content: string; language?: string }> = []
    let lastIndex = 0
    let match

    while ((match = codeBlockRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push({
          type: 'text',
          content: text.slice(lastIndex, match.index),
        })
      }

      parts.push({
        type: 'code',
        content: match[2].trim(),
        language: match[1] || 'plaintext',
      })

      lastIndex = match.index + match[0].length
    }

    if (lastIndex < text.length) {
      parts.push({
        type: 'text',
        content: text.slice(lastIndex),
      })
    }

    return parts.length > 0 ? parts : [{ type: 'text', content: text }]
  }

  const highlightCode = (code: string, language: string) => {
    if (hljs.getLanguage(language)) {
      try {
        return hljs.highlight(code, { language }).value
      } catch (err) {
        return hljs.highlightAuto(code).value
      }
    }
    return hljs.highlightAuto(code).value
  }

  const copyToClipboard = async (text: string, index: number) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedIndex(index)
      setTimeout(() => setCopiedIndex(null), 2000)
    } catch (err) {
      console.error('Failed to copy text:', err)
    }
  }

  const parts = extractCodeBlocks(content)

  return (
    <div>
      {parts.map((part, index) => {
        if (part.type === 'code') {
          const codePart = part as { type: 'code'; content: string; language?: string }
          const highlightedCode = highlightCode(codePart.content, codePart.language || 'plaintext')
          return (
            <div key={index} className="my-4">
              <div className="relative group">
                <div className="bg-dark-800 rounded-lg overflow-hidden border border-dark-600">
                  {codePart.language && (
                    <div className="px-4 py-2 bg-dark-700 text-gray-400 text-xs font-mono border-b border-dark-600">
                      {codePart.language}
                    </div>
                  )}
                  <div className="relative">
                    <pre className="p-4 overflow-x-auto">
                      <code
                        className="language-typescript"
                        dangerouslySetInnerHTML={{ __html: highlightedCode }}
                      />
                    </pre>
                    <button
                      onClick={() => copyToClipboard(codePart.content, index)}
                      className="absolute top-2 right-2 px-3 py-1.5 bg-dark-700 hover:bg-dark-600 text-gray-300 text-xs rounded transition-colors duration-200 flex items-center space-x-1 opacity-0 group-hover:opacity-100"
                    >
                      {copiedIndex === index ? (
                        <>
                          <span>✓</span>
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <span>📋</span>
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )
        }
        return (
          <div key={index} className="whitespace-pre-wrap break-words">
            {part.content}
          </div>
        )
      })}
    </div>
  )
}

export default CodeBlock

