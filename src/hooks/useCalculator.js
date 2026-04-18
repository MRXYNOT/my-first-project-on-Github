import { useMemo, useState } from 'react'
import {
  DIGIT_LIMIT,
  HISTORY_LIMIT,
  INITIAL_CALC_STATE,
  LABEL_BY_OPERATOR,
  OPERATOR_BY_LABEL,
} from '../constants/calculator'
import {
  buildCompletedExpression,
  buildExpression,
  calculate,
  countDigits,
  formatDisplayValue,
  numberToRawString,
} from '../utils/calculator'

const DIGIT_PATTERN = /^\d$/

const resetStateForFreshInput = (nextDigit) => ({
  ...INITIAL_CALC_STATE,
  display: nextDigit,
})

function createHistoryEntry(expression, result) {
  return {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    expression,
    result,
  }
}

export function useCalculator() {
  const [calc, setCalc] = useState(INITIAL_CALC_STATE)
  const [history, setHistory] = useState([])
  const [isHistoryOpen, setIsHistoryOpen] = useState(false)

  const displayValue = useMemo(
    () => formatDisplayValue(calc.display),
    [calc.display],
  )

  const addToHistory = (expression, result) => {
    setHistory((previous) => {
      const nextItem = createHistoryEntry(expression, result)
      return [nextItem, ...previous].slice(0, HISTORY_LIMIT)
    })
  }

  const handleDigit = (digit) => {
    setCalc((previous) => {
      if (previous.isError) {
        return resetStateForFreshInput(digit)
      }

      if (previous.overwrite) {
        const expression = previous.operator
          ? buildExpression(previous.stored, previous.operator, digit, true)
          : ''

        return {
          ...previous,
          display: digit,
          overwrite: false,
          expression,
        }
      }

      if (countDigits(previous.display) >= DIGIT_LIMIT) {
        return previous
      }

      let nextDisplay = previous.display
      if (previous.display === '0') nextDisplay = digit
      else if (previous.display === '-0') nextDisplay = `-${digit}`
      else nextDisplay = `${previous.display}${digit}`

      const expression = previous.operator
        ? buildExpression(previous.stored, previous.operator, nextDisplay, true)
        : previous.expression

      return {
        ...previous,
        display: nextDisplay,
        expression,
      }
    })
  }

  const handleDecimal = () => {
    setCalc((previous) => {
      if (previous.isError) {
        return {
          ...INITIAL_CALC_STATE,
          display: '0.',
        }
      }

      if (previous.overwrite) {
        const nextDisplay = '0.'
        const expression = previous.operator
          ? buildExpression(
              previous.stored,
              previous.operator,
              nextDisplay,
              true,
            )
          : ''

        return {
          ...previous,
          display: nextDisplay,
          overwrite: false,
          expression,
        }
      }

      if (previous.display.includes('.')) {
        return previous
      }

      const nextDisplay = `${previous.display}.`
      const expression = previous.operator
        ? buildExpression(previous.stored, previous.operator, nextDisplay, true)
        : previous.expression

      return {
        ...previous,
        display: nextDisplay,
        expression,
      }
    })
  }

  const handleClear = () => {
    setCalc(INITIAL_CALC_STATE)
  }

  const handleToggleSign = () => {
    setCalc((previous) => {
      if (previous.isError) {
        return INITIAL_CALC_STATE
      }

      let nextDisplay = previous.display
      if (previous.overwrite && previous.operator) nextDisplay = '-0'
      else if (previous.display.startsWith('-')) nextDisplay = previous.display.slice(1)
      else if (previous.display === '0') nextDisplay = '-0'
      else nextDisplay = `-${previous.display}`

      const expression = previous.operator
        ? buildExpression(previous.stored, previous.operator, nextDisplay, true)
        : previous.expression

      return {
        ...previous,
        display: nextDisplay,
        overwrite: false,
        expression,
      }
    })
  }

  const handlePercent = () => {
    setCalc((previous) => {
      if (previous.isError) {
        return INITIAL_CALC_STATE
      }

      const parsed = Number(previous.display)
      const nextDisplay = numberToRawString(parsed / 100)
      const expression = previous.operator
        ? buildExpression(previous.stored, previous.operator, nextDisplay, true)
        : previous.expression

      return {
        ...previous,
        display: nextDisplay,
        overwrite: false,
        expression,
      }
    })
  }

  const handleOperator = (nextOperator) => {
    setCalc((previous) => {
      const currentValue = Number(previous.display)

      if (previous.isError) {
        return {
          ...INITIAL_CALC_STATE,
          stored: 0,
          operator: nextOperator,
          overwrite: true,
          expression: `0 ${LABEL_BY_OPERATOR[nextOperator]}`,
        }
      }

      if (previous.stored === null) {
        return {
          ...previous,
          stored: currentValue,
          operator: nextOperator,
          overwrite: true,
          expression: `${formatDisplayValue(numberToRawString(currentValue))} ${LABEL_BY_OPERATOR[nextOperator]}`,
        }
      }

      if (previous.operator && !previous.overwrite) {
        const result = calculate(previous.stored, currentValue, previous.operator)
        const attemptedExpression = buildCompletedExpression(
          previous.stored,
          previous.operator,
          previous.display,
        )

        if (result === null) {
          return {
            ...INITIAL_CALC_STATE,
            display: 'Error',
            expression: attemptedExpression,
            overwrite: true,
            isError: true,
          }
        }

        const nextDisplay = numberToRawString(result)
        return {
          ...previous,
          display: nextDisplay,
          stored: result,
          operator: nextOperator,
          overwrite: true,
          expression: `${formatDisplayValue(nextDisplay)} ${LABEL_BY_OPERATOR[nextOperator]}`,
        }
      }

      return {
        ...previous,
        operator: nextOperator,
        overwrite: true,
        expression: `${formatDisplayValue(numberToRawString(previous.stored))} ${LABEL_BY_OPERATOR[nextOperator]}`,
      }
    })
  }

  const handleEquals = () => {
    if (
      calc.isError ||
      calc.operator === null ||
      calc.stored === null ||
      calc.overwrite
    ) {
      return
    }

    const left = calc.stored
    const right = Number(calc.display)
    const result = calculate(left, right, calc.operator)
    const expression = buildCompletedExpression(left, calc.operator, calc.display)

    if (result === null) {
      addToHistory(expression, 'Error')
      setCalc({
        ...INITIAL_CALC_STATE,
        display: 'Error',
        expression,
        overwrite: true,
        isError: true,
      })
      return
    }

    const resultRaw = numberToRawString(result)
    addToHistory(expression, formatDisplayValue(resultRaw))
    setCalc((previous) => ({
      ...previous,
      display: resultRaw,
      stored: null,
      operator: null,
      overwrite: true,
      expression,
    }))
  }

  const handleButtonPress = (label) => {
    if (DIGIT_PATTERN.test(label)) {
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

  return {
    calc,
    displayValue,
    history,
    isHistoryOpen,
    toggleHistory: () => setIsHistoryOpen((previous) => !previous),
    clearHistory: () => setHistory([]),
    handleButtonPress,
  }
}
