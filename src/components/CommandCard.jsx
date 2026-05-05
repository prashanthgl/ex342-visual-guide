import { useState } from 'react'

export default function CommandCard({ cmd, description }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(cmd).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <div className="command-card">
      <div className="cmd-line">
        <span className="cmd-prompt">$</span>
        <span className="cmd-text">{cmd}</span>
        <button
          className={`copy-btn ${copied ? 'copied' : ''}`}
          onClick={handleCopy}
          title="Copy to clipboard"
        >
          {copied ? '✓' : '⎘'}
        </button>
      </div>
      {description && <p className="cmd-desc">{description}</p>}
    </div>
  )
}
