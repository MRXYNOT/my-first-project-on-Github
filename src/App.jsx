import './App.css'

function App() {
  const rows = [
    [
      { label: 'C', variant: 'control' },
      { label: '+/-', variant: 'control' },
      { label: '%', variant: 'control' },
      { label: '÷', variant: 'operator' },
    ],
    [
      { label: '7', variant: 'key' },
      { label: '8', variant: 'key' },
      { label: '9', variant: 'key' },
      { label: '×', variant: 'operator' },
    ],
    [
      { label: '4', variant: 'key' },
      { label: '5', variant: 'key' },
      { label: '6', variant: 'key' },
      { label: '−', variant: 'operator' },
    ],
    [
      { label: '1', variant: 'key' },
      { label: '2', variant: 'key' },
      { label: '3', variant: 'key' },
      { label: '+', variant: 'operator' },
    ],
    [
      { label: '0', variant: 'key wide' },
      { label: '.', variant: 'key' },
      { label: '=', variant: 'operator' },
    ],
  ]

  return (
    <main className="scene">
      <div className="ring ring-top" aria-hidden="true" />
      <div className="ring ring-bottom" aria-hidden="true" />

      <section className="calculator" aria-label="Calculator UI">
        <header className="display">
          <p className="expression">4,900 + 15,910</p>
          <h1 className="result">20,810</h1>
        </header>

        <div className="keys" role="group" aria-label="Calculator buttons">
          {rows.map((row, rowIndex) => (
            <div className="row" key={rowIndex}>
              {row.map((button, buttonIndex) => (
                <button
                  type="button"
                  key={`${button.label}-${rowIndex}-${buttonIndex}`}
                  className={`btn ${button.variant}`}
                  aria-label={button.label}
                >
                  {button.label}
                </button>
              ))}
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

export default App
