# Gestor de Matriculas

Una mini-app extremadamente simple y "barebones" construida usando React , TypeScript y Tailwind CSS, ensamblada con Vite

## Stack

- [React 18](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vite](https://vitejs.dev/)

## Inicialmente

### Instalacion de Dependencias

```bash
npm install
```

### Set up de las varaibles de entorno

```bash
cp .env.example .env
```

### Arrancado del servidor del desarrollo

```bash
npm run dev
```

Va a ser ejecutada en la direccion  `http://localhost:5173`

### El "build" previo a la produccion

```bash
npm run build
```

## La estructura de carpetas

```ts
react/
├── src/
│   ├── components/    # Componentes React reutilizables
│   ├── hooks/         # React hooks personalizados
│   ├── assets/        # Archivos estaticos
│   ├── styles/        # CSS / Tailwind 
│   ├── App.tsx        # Root 
│   └── main.tsx       # Entrada del input
├── docs/              # Documentacion
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## Connecting to the Express Backend

Vite incluye  un "built-in proxy".

```ts
proxy: {
  '/api': 'http://localhost:3000',
}
```

Este proxy redirige cualquier   `/api/*` request desde el front-end al backedn provisto por express durante el desarrollo, se evita los problemas derivados de las "cross-origin" requests.
