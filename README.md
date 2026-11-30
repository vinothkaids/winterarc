# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

## Backend

The Express API is in `Backend`. Install its dependencies with `npm install`, set
`MONGO_URL` in `Backend/.env` to your MongoDB connection string, then run
`npm start` from the `Backend` directory. The API listens on port 3000.

`frontend/eventloop.js` is a standalone example showing synchronous logs,
promise callbacks, and a timer callback.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
