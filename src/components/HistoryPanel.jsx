function HistoryPanel({ history, isOpen, onClear }) {
  return (
    <aside
      id="history-panel"
      className={`history-panel ${isOpen ? 'open' : ''}`.trim()}
      aria-hidden={!isOpen}
    >
      <div className="history-head">
        <p className="history-title">History</p>
        {history.length > 0 ? (
          <button type="button" className="history-clear" onClick={onClear}>
            Clear
          </button>
        ) : null}
      </div>
      {history.length === 0 ? (
        <p className="history-empty">No calculations yet.</p>
      ) : (
        <ul className="history-list">
          {history.map((item) => (
            <li className="history-item" key={item.id}>
              <p className="history-expression">{item.expression}</p>
              <p className="history-result">{item.result}</p>
            </li>
          ))}
        </ul>
      )}
    </aside>
  )
}

export default HistoryPanel
