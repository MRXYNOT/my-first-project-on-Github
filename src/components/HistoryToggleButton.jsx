function HistoryToggleButton({ isOpen, onToggle }) {
  return (
    <button
      type="button"
      className={`history-toggle ${isOpen ? 'open' : ''}`.trim()}
      aria-label="Show calculation history"
      aria-expanded={isOpen}
      aria-controls="history-panel"
      onClick={onToggle}
    >
      <svg
        viewBox="0 0 24 24"
        role="presentation"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M3 12a9 9 0 1 0 2.64-6.36M3 4v4h4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 7.2v5.1l3.75 2.05"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  )
}

export default HistoryToggleButton
