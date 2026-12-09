# React + Vite

## Deployment

The frontend is deployed to Vercel and the Express API is deployed separately to Render.

1. Create a Render web service from this repository using the root `render.yaml` blueprint. Its persistent disk stores SQLite data at `/var/data/expenses.db`.
2. In Vercel, import the same repository and set the project root directory to `frontend`.
3. Add `VITE_API_URL` in the Vercel project settings, set to the Render service URL followed by `/api/expenses` (for example, `https://your-service.onrender.com/api/expenses`).
4. Redeploy the Vercel project after setting the environment variable.

For local development, start the API with `npm start` from `backend`, then start Vite from `frontend`; Vite proxies `/api` requests to `http://localhost:5000`.

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
