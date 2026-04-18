import { OPERATOR_BY_LABEL } from '../constants/calculator'

function CalculatorKeypad({ buttonRows, activeOperator, onButtonPress }) {
  return (
    <div className="keys" role="group" aria-label="Calculator buttons">
      {buttonRows.map((row, rowIndex) => (
        <div className="row" key={rowIndex}>
          {row.map((button, buttonIndex) => {
            const isActiveOperator =
              button.label in OPERATOR_BY_LABEL &&
              activeOperator === OPERATOR_BY_LABEL[button.label]

            return (
              <button
                type="button"
                key={`${button.label}-${rowIndex}-${buttonIndex}`}
                className={`btn ${button.variant} ${isActiveOperator ? 'active-operator' : ''}`.trim()}
                aria-label={button.label}
                onClick={() => onButtonPress(button.label)}
              >
                {button.label}
              </button>
            )
          })}
        </div>
      ))}
    </div>
  )
}

export default CalculatorKeypad
