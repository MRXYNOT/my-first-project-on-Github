export const OPERATOR_BY_LABEL = {
  '÷': '/',
  '×': '*',
  '−': '-',
  '+': '+',
}

export const LABEL_BY_OPERATOR = {
  '/': '÷',
  '*': '×',
  '-': '−',
  '+': '+',
}

export const DIGIT_LIMIT = 12
export const HISTORY_LIMIT = 12

export const BUTTON_ROWS = [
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

export const INITIAL_CALC_STATE = {
  display: '0',
  stored: null,
  operator: null,
  overwrite: false,
  expression: '',
  isError: false,
}
