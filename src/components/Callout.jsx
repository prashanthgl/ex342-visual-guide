export default function Callout({ type = 'info', title, children }) {
  const icons = {
    info: 'ℹ️',
    warning: '⚠️',
    danger: '🔴',
    success: '✅',
  }

  return (
    <div className={`callout ${type}`}>
      <span className="callout-icon">{icons[type]}</span>
      <div className="callout-content">
        {title && <div className="callout-title">{title}</div>}
        <p>{children}</p>
      </div>
    </div>
  )
}
