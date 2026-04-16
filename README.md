# React App

A React + TypeScript + Tailwind CSS project built with Vite.

## Stack

- [React 18](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vite](https://vitejs.dev/)

## Getting Started

### Install dependencies

```bash
npm install
```

### Set up environment variables

```bash
cp .env.example .env
```

### Start the development server

```bash
npm run dev
```

App will be running at `http://localhost:5173`

### Build for production

```bash
npm run build
```

## Project Structure

```
react/
├── src/
│   ├── components/    # Reusable React components
│   ├── hooks/         # Custom React hooks
│   ├── assets/        # Images, fonts, static files
│   ├── styles/        # Global CSS / Tailwind entry
│   ├── App.tsx        # Root component
│   └── main.tsx       # Entry point
├── docs/              # Project documentation
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## Connecting to the Express Backend

The Vite dev server includes a built-in proxy. To enable it, uncomment the proxy section in `vite.config.ts`:

```ts
proxy: {
  '/api': 'http://localhost:3000',
}
```

This forwards any `/api/*` requests from the frontend to your Express server during development — no CORS issues.
