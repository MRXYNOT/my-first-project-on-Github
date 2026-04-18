function CalculatorDisplay({ expression, result }) {
  return (
    <header className="display">
      <p className="expression">{expression || '\u00A0'}</p>
      <h1 className="result">{result}</h1>
    </header>
  )
}

export default CalculatorDisplay
