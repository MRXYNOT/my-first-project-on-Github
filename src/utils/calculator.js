import { LABEL_BY_OPERATOR } from '../constants/calculator'

export function countDigits(rawValue) {
  return rawValue.replace('-', '').replace('.', '').length
}

function formatIntegerWithCommas(integerPart) {
  return integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}

export function formatDisplayValue(rawValue) {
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

export function numberToRawString(value) {
  const rounded = Number.parseFloat(value.toFixed(12))
  const normalized = Object.is(rounded, -0) ? 0 : rounded
  return String(normalized)
}

export function calculate(left, right, operator) {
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

export function buildExpression(stored, operator, current, includeCurrent = false) {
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

export function buildCompletedExpression(leftValue, operator, rightRawValue) {
  const left = formatDisplayValue(numberToRawString(leftValue))
  const right = formatDisplayValue(rightRawValue)
  return `${left} ${LABEL_BY_OPERATOR[operator]} ${right}`
}
