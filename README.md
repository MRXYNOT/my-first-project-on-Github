# iCalculator (Vite)

`iCalculator` is a dark-mode calculator UI built with React + Vite, styled to match the provided design reference.

![iCalculator Preview](./preview.png)

## Features

- Custom dark calculator interface
- Functional keys: `0-9`, `.`, `+`, `−`, `×`, `÷`, `%`, `+/-`, `C`, `=`
- Live expression display above the result
- Division-by-zero handling (`Error`)
- Responsive layout for desktop and mobile

## Tech Stack

- React
- Vite
- CSS

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Open the local URL shown in your terminal.

## Available Scripts

- `npm run dev` - start local dev server
- `npm run build` - create production build
- `npm run preview` - preview production build locally
- `npm run lint` - run ESLint

## Project Structure

```text
src/
  App.jsx      # Calculator UI + logic
  App.css      # Calculator styling
  index.css    # Global styles
```
