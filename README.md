# iCalculator

`iCalculator` is a dark-themed calculator app built with React + Vite.

![iCalculator Preview](./preview.png)

## Features

- Premium dark calculator UI inspired by your design reference
- Full calculator functionality:
  - Digits: `0-9`
  - Operations: `+`, `−`, `×`, `÷`
  - Utility: `.`, `%`, `+/-`, `C`, `=`
- Live expression display above the result
- Calculation history panel (top-right history icon)
- History clear action
- Division-by-zero handling (`Error`)
- Responsive layout for desktop and mobile

## Tech Stack

- React 19
- Vite
- ESLint
- Plain CSS (no UI framework)

## Run Locally

```bash
npm install
npm run dev
```

Open the local URL shown in your terminal.

## Scripts

- `npm run dev` - start development server
- `npm run build` - build for production
- `npm run preview` - preview production build
- `npm run lint` - run lint checks

## Project Structure

```text
src/
  App.jsx
  App.css
  index.css
  components/
    CalculatorDisplay.jsx
    CalculatorKeypad.jsx
    HistoryPanel.jsx
    HistoryToggleButton.jsx
  constants/
    calculator.js
  hooks/
    useCalculator.js
  utils/
    calculator.js
```
