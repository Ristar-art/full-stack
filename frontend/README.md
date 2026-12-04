# Todo Frontend

A plain HTML, CSS and JavaScript todo list. There is no build step and nothing to install.

## Requirements

The backend must be running, because the frontend loads and saves todos through its API.
See [`../backend/README.md`](../backend/README.md).

## Getting started

### Option 1: Let the backend serve it (easiest)

1. Start the backend:

   ```bash
   cd backend
   npm install
   npm start
   ```

2. Open **http://localhost:3000** in your browser.

That's it. The backend serves this folder automatically.

### Option 2: Run it on its own

Keep the backend running in one terminal. Then serve this folder with any static file server in a second terminal:

```bash
cd frontend
npx serve -l 5500 .
```

Or with Python:

```bash
cd frontend
python3 -m http.server 5500
```

Or in VS Code, right-click `index.html` and choose **Open with Live Server** (needs the Live Server extension).

Then open the address the server prints, for example http://localhost:5500.

## Configuration

The backend address is set at the top of `app.js`:

```js
const API_URL = "http://localhost:3000/api/todos";
```

Change it if your backend runs on a different port or host.

## Files

| File         | Purpose                                         |
| ------------ | ----------------------------------------------- |
| `index.html` | Page structure                                  |
| `style.css`  | Styling                                         |
| `app.js`     | Calls the API and draws the todo list           |

## Troubleshooting

- **The list is empty and nothing saves:** make sure the backend is running on port 3000.
- **"Failed to fetch" in the browser console:** the backend is not running, or `API_URL` points to the wrong address.
