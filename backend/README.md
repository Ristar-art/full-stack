# Todo Backend

A simple Express server that stores todos in a JSON file (`db.json`).

## Requirements

- [Node.js](https://nodejs.org/) 18 or newer
- npm (comes with Node.js)

## Getting started

1. Go into the backend folder:

   ```bash
   cd backend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the server:

   ```bash
   npm start
   ```

   Or, to restart automatically when you change a file:

   ```bash
   npm run dev
   ```

4. The server runs at **http://localhost:3000**.

   To use a different port:

   ```bash
   PORT=4000 npm start
   ```

   If you change the port, also update the `/api` proxy target in `frontend/vite.config.js`.

The server also serves the built React app from `frontend/dist`. After running `npm run build` in `frontend/`, opening http://localhost:3000 shows the todo app. While developing the frontend, use the Vite dev server instead (see [`../frontend/README.md`](../frontend/README.md)).

## API

| Method | Route            | Body                                   | Description         |
| ------ | ---------------- | -------------------------------------- | ------------------- |
| GET    | `/api/todos`     | –                                      | List all todos      |
| POST   | `/api/todos`     | `{ "title": "Buy milk" }`              | Create a todo       |
| PATCH  | `/api/todos/:id` | `{ "title"?: string, "completed"?: boolean }` | Update a todo |
| DELETE | `/api/todos/:id` | –                                      | Delete a todo       |

### Try it with curl

```bash
# Create
curl -X POST http://localhost:3000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Buy milk"}'

# List
curl http://localhost:3000/api/todos

# Mark as done (replace <id>)
curl -X PATCH http://localhost:3000/api/todos/<id> \
  -H "Content-Type: application/json" \
  -d '{"completed":true}'

# Delete (replace <id>)
curl -X DELETE http://localhost:3000/api/todos/<id>
```

## The database

Todos are saved in `db.json`:

```json
{
  "todos": [
    {
      "id": "e38d102f-...",
      "title": "Buy milk",
      "completed": false,
      "createdAt": "2026-12-04T06:30:36.731Z"
    }
  ]
}
```

To clear all todos, stop the server and replace the contents of `db.json` with:

```json
{ "todos": [] }
```
