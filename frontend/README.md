# Todo Frontend

A React todo list built with [Vite](https://vite.dev/).

## Requirements

- [Node.js](https://nodejs.org/) 20 or newer
- The backend must be running, because the frontend loads and saves todos through its API.
  See [`../backend/README.md`](../backend/README.md).

## Getting started (development)

Use two terminals.

**Terminal 1: start the backend**

```bash
cd backend
npm install
npm start
```

**Terminal 2: start the frontend**

```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:5173**. Changes to files in `src/` show up in the browser straight away.

While developing, Vite forwards every request that starts with `/api` to the backend on
http://localhost:3000 (see `vite.config.js`), so the React code just calls `/api/todos`.

## Production build

Build the app into the `dist/` folder:

```bash
cd frontend
npm run build
```

Then start the backend. It serves the built app, so everything runs from one address:

```bash
cd backend
npm start
```

Open **http://localhost:3000**.

Run `npm run build` again whenever you change the frontend, then refresh the page.

## Scripts

| Command           | What it does                                   |
| ----------------- | ---------------------------------------------- |
| `npm run dev`     | Start the dev server on http://localhost:5173  |
| `npm run build`   | Build the app into `dist/`                     |
| `npm run preview` | Preview the built app locally                  |

## Files

| File                | Purpose                                          |
| ------------------- | ------------------------------------------------ |
| `index.html`        | Page shell that loads the React app              |
| `vite.config.js`    | Vite settings, including the `/api` proxy        |
| `src/main.jsx`      | Starts React and renders `<App />`               |
| `src/App.jsx`       | The todo list: state, form and API calls         |
| `src/TodoItem.jsx`  | A single todo row (checkbox, title, delete)      |
| `src/index.css`     | Styling                                          |

## Troubleshooting

- **"Could not reach the server. Is the backend running?"**: start the backend on port 3000.
- **Backend on a different port:** change the proxy target in `vite.config.js`.
- **http://localhost:3000 shows a blank page or old version:** run `npm run build` in `frontend/`.
