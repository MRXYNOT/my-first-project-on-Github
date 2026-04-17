import { useMemo, useState } from 'react'
import './App.css'

const OPERATOR_BY_LABEL = {
  '÷': '/',
  '×': '*',
  '−': '-',
  '+': '+',
}

const LABEL_BY_OPERATOR = {
  '/': '÷',
  '*': '×',
  '-': '−',
  '+': '+',
}

const DIGIT_LIMIT = 12

const BUTTON_ROWS = [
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

const INITIAL_STATE = {
  display: '0',
  stored: null,
  operator: null,
  overwrite: false,
  expression: '',
  isError: false,
}

function countDigits(rawValue) {
  return rawValue.replace('-', '').replace('.', '').length
}

function formatIntegerWithCommas(integerPart) {
  return integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}

function formatDisplayValue(rawValue) {
  if (rawValue === 'Error') {
    return rawValue
  }

  const negative = rawValue.startsWith('-')
  const absolute = negative ? rawValue.slice(1) : rawValue
  const [integerPart = '0', decimalPart] = absolute.split('.')
  const normalizedInteger = integerPart.replace(/^0+(?=\d)/, '') || '0'
  const groupedInteger = formatIntegerWithCommas(normalizedInteger)
  const sign = negative ? '-' : ''

  if (decimalPart !== undefined) {
    return `${sign}${groupedInteger}.${decimalPart}`
  }

  return `${sign}${groupedInteger}`
}

function numberToRawString(value) {
  const rounded = Number.parseFloat(value.toFixed(12))
  const normalized = Object.is(rounded, -0) ? 0 : rounded
  return String(normalized)
}

function calculate(left, right, operator) {
  let result = null

  if (operator === '+') result = left + right
  if (operator === '-') result = left - right
  if (operator === '*') result = left * right
  if (operator === '/') result = right === 0 ? null : left / right

  if (result === null || !Number.isFinite(result)) {
    return null
  }

  return Number.parseFloat(result.toFixed(12))
}

function buildExpression(stored, operator, current, includeCurrent = false) {
  if (stored === null || operator === null) {
    return ''
  }

  const left = formatDisplayValue(numberToRawString(stored))
  const opLabel = LABEL_BY_OPERATOR[operator]

  if (!includeCurrent) {
    return `${left} ${opLabel}`
  }

  return `${left} ${opLabel} ${formatDisplayValue(current)}`
}

function App() {
  const [calc, setCalc] = useState(INITIAL_STATE)

  const displayValue = useMemo(
    () => formatDisplayValue(calc.display),
    [calc.display],
  )

  const resetStateForFreshInput = (nextDigit) => ({
    ...INITIAL_STATE,
    display: nextDigit,
  })

  const handleDigit = (digit) => {
    setCalc((prev) => {
      if (prev.isError) {
        return resetStateForFreshInput(digit)
      }

      if (prev.overwrite) {
        const expression = prev.operator
          ? buildExpression(prev.stored, prev.operator, digit, true)
          : ''

        return {
          ...prev,
          display: digit,
          overwrite: false,
          expression,
        }
      }

      if (countDigits(prev.display) >= DIGIT_LIMIT) {
        return prev
      }

      let nextDisplay = prev.display

      if (prev.display === '0') nextDisplay = digit
      else if (prev.display === '-0') nextDisplay = `-${digit}`
      else nextDisplay = `${prev.display}${digit}`

      const expression = prev.operator
        ? buildExpression(prev.stored, prev.operator, nextDisplay, true)
        : prev.expression

      return {
        ...prev,
        display: nextDisplay,
        expression,
      }
    })
  }

  const handleDecimal = () => {
    setCalc((prev) => {
      if (prev.isError) {
        return {
          ...INITIAL_STATE,
          display: '0.',
        }
      }

      if (prev.overwrite) {
        const nextDisplay = '0.'
        const expression = prev.operator
          ? buildExpression(prev.stored, prev.operator, nextDisplay, true)
          : ''

        return {
          ...prev,
          display: nextDisplay,
          overwrite: false,
          expression,
        }
      }

      if (prev.display.includes('.')) {
        return prev
      }

      const nextDisplay = `${prev.display}.`
      const expression = prev.operator
        ? buildExpression(prev.stored, prev.operator, nextDisplay, true)
        : prev.expression

      return {
        ...prev,
        display: nextDisplay,
        expression,
      }
    })
  }

  const handleClear = () => {
    setCalc(INITIAL_STATE)
  }

  const handleToggleSign = () => {
    setCalc((prev) => {
      if (prev.isError) {
        return INITIAL_STATE
      }

      let nextDisplay = prev.display

      if (prev.overwrite && prev.operator) {
        nextDisplay = '-0'
      } else if (prev.display.startsWith('-')) {
        nextDisplay = prev.display.slice(1)
      } else if (prev.display === '0') {
        nextDisplay = '-0'
      } else {
        nextDisplay = `-${prev.display}`
      }

      const expression = prev.operator
        ? buildExpression(prev.stored, prev.operator, nextDisplay, true)
        : prev.expression

      return {
        ...prev,
        display: nextDisplay,
        overwrite: false,
        expression,
      }
    })
  }

  const handlePercent = () => {
    setCalc((prev) => {
      if (prev.isError) {
        return INITIAL_STATE
      }

      const parsed = Number(prev.display)
      const nextDisplay = numberToRawString(parsed / 100)
      const expression = prev.operator
        ? buildExpression(prev.stored, prev.operator, nextDisplay, true)
        : prev.expression

      return {
        ...prev,
        display: nextDisplay,
        overwrite: false,
        expression,
      }
    })
  }

  const handleOperator = (nextOperator) => {
    setCalc((prev) => {
      const currentValue = Number(prev.display)

      if (prev.isError) {
        return {
          ...INITIAL_STATE,
          stored: 0,
          operator: nextOperator,
          overwrite: true,
          expression: `0 ${LABEL_BY_OPERATOR[nextOperator]}`,
        }
      }

      if (prev.stored === null) {
        return {
          ...prev,
          stored: currentValue,
          operator: nextOperator,
          overwrite: true,
          expression: `${formatDisplayValue(numberToRawString(currentValue))} ${LABEL_BY_OPERATOR[nextOperator]}`,
        }
      }

      if (prev.operator && !prev.overwrite) {
        const result = calculate(prev.stored, currentValue, prev.operator)
        const attemptedExpression = `${formatDisplayValue(numberToRawString(prev.stored))} ${LABEL_BY_OPERATOR[prev.operator]} ${formatDisplayValue(prev.display)}`

        if (result === null) {
          return {
            ...INITIAL_STATE,
            display: 'Error',
            expression: attemptedExpression,
            overwrite: true,
            isError: true,
          }
        }

        const nextDisplay = numberToRawString(result)

        return {
          ...prev,
          display: nextDisplay,
          stored: result,
          operator: nextOperator,
          overwrite: true,
          expression: `${formatDisplayValue(nextDisplay)} ${LABEL_BY_OPERATOR[nextOperator]}`,
        }
      }

      return {
        ...prev,
        operator: nextOperator,
        overwrite: true,
        expression: `${formatDisplayValue(numberToRawString(prev.stored))} ${LABEL_BY_OPERATOR[nextOperator]}`,
      }
    })
  }

  const handleEquals = () => {
    setCalc((prev) => {
      if (prev.isError || prev.operator === null || prev.stored === null) {
        return prev
      }

      if (prev.overwrite) {
        return prev
      }

      const left = prev.stored
      const right = Number(prev.display)
      const result = calculate(left, right, prev.operator)
      const expression = `${formatDisplayValue(numberToRawString(left))} ${LABEL_BY_OPERATOR[prev.operator]} ${formatDisplayValue(prev.display)}`

      if (result === null) {
        return {
          ...INITIAL_STATE,
          display: 'Error',
          expression,
          overwrite: true,
          isError: true,
        }
      }

      return {
        ...prev,
        display: numberToRawString(result),
        stored: null,
        operator: null,
        overwrite: true,
        expression,
      }
    })
  }

  const handleButtonPress = (label) => {
    if (/^\d$/.test(label)) {
      handleDigit(label)
      return
    }

    if (label === '.') {
      handleDecimal()
      return
    }

    if (label === 'C') {
      handleClear()
      return
    }

    if (label === '+/-') {
      handleToggleSign()
      return
    }

    if (label === '%') {
      handlePercent()
      return
    }

    if (label === '=') {
      handleEquals()
      return
    }

    if (label in OPERATOR_BY_LABEL) {
      handleOperator(OPERATOR_BY_LABEL[label])
    }
  }

  return (
    <main className="scene">
      <div className="ring ring-top" aria-hidden="true" />
      <div className="ring ring-bottom" aria-hidden="true" />

      <section className="calculator" aria-label="Calculator UI">
        <header className="display">
          <p className="expression">{calc.expression || '\u00A0'}</p>
          <h1 className="result">{displayValue}</h1>
        </header>

        <div className="keys" role="group" aria-label="Calculator buttons">
          {BUTTON_ROWS.map((row, rowIndex) => (
            <div className="row" key={rowIndex}>
              {row.map((button, buttonIndex) => {
                const isActiveOperator =
                  button.label in OPERATOR_BY_LABEL &&
                  calc.operator === OPERATOR_BY_LABEL[button.label]

                return (
                  <button
                    type="button"
                    key={`${button.label}-${rowIndex}-${buttonIndex}`}
                    className={`btn ${button.variant} ${isActiveOperator ? 'active-operator' : ''}`.trim()}
                    aria-label={button.label}
                    onClick={() => handleButtonPress(button.label)}
                  >
                    {button.label}
                  </button>
                )
              })}
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

export default App
