import './App.css'
import CalculatorDisplay from './components/CalculatorDisplay'
import CalculatorKeypad from './components/CalculatorKeypad'
import HistoryPanel from './components/HistoryPanel'
import HistoryToggleButton from './components/HistoryToggleButton'
import { BUTTON_ROWS } from './constants/calculator'
import { useCalculator } from './hooks/useCalculator'

function App() {
  const {
    calc,
    displayValue,
    history,
    isHistoryOpen,
    toggleHistory,
    clearHistory,
    handleButtonPress,
  } = useCalculator()

  return (
    <main className="scene">
      <div className="ring ring-top" aria-hidden="true" />
      <div className="ring ring-bottom" aria-hidden="true" />
      <div className="brand-mark" aria-hidden="true" data-text="iCalculator">
        <span className="brand-word">iCalculator</span>
      </div>

      <section className="calculator" aria-label="Calculator UI">
        <HistoryToggleButton isOpen={isHistoryOpen} onToggle={toggleHistory} />
        <HistoryPanel history={history} isOpen={isHistoryOpen} onClear={clearHistory} />
        <CalculatorDisplay expression={calc.expression} result={displayValue} />
        <CalculatorKeypad
          buttonRows={BUTTON_ROWS}
          activeOperator={calc.operator}
          onButtonPress={handleButtonPress}
        />
      </section>
    </main>
  )
}

export default App
