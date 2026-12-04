import express from "express";
import { readFile, writeFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = path.join(__dirname, "db.json");
const PORT = process.env.PORT || 3000;

const app = express();
app.use(express.json());

// Allow the frontend to call the API from another origin (e.g. Live Server)
app.use((req, res, next) => {
  res.set("Access-Control-Allow-Origin", "*");
  res.set("Access-Control-Allow-Methods", "GET,POST,PATCH,DELETE,OPTIONS");
  res.set("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});

// Serve the built React app (run `npm run build` in frontend/ first)
app.use(express.static(path.join(__dirname, "..", "frontend", "dist")));

// --- tiny JSON "database" helpers ---
async function readDb() {
  try {
    return JSON.parse(await readFile(DB_PATH, "utf8"));
  } catch {
    return { todos: [] };
  }
}

async function writeDb(data) {
  await writeFile(DB_PATH, JSON.stringify(data, null, 2));
}

// --- routes ---
app.get("/api/todos", async (req, res) => {
  const db = await readDb();
  res.json(db.todos);
});

app.post("/api/todos", async (req, res) => {
  const title = req.body?.title?.trim();
  if (!title) return res.status(400).json({ error: "title is required" });

  const db = await readDb();
  const todo = { id: randomUUID(), title, completed: false, createdAt: new Date().toISOString() };
  db.todos.push(todo);
  await writeDb(db);
  res.status(201).json(todo);
});

app.patch("/api/todos/:id", async (req, res) => {
  const db = await readDb();
  const todo = db.todos.find((t) => t.id === req.params.id);
  if (!todo) return res.status(404).json({ error: "not found" });

  if (typeof req.body?.title === "string" && req.body.title.trim()) todo.title = req.body.title.trim();
  if (typeof req.body?.completed === "boolean") todo.completed = req.body.completed;
  await writeDb(db);
  res.json(todo);
});

app.delete("/api/todos/:id", async (req, res) => {
  const db = await readDb();
  const before = db.todos.length;
  db.todos = db.todos.filter((t) => t.id !== req.params.id);
  if (db.todos.length === before) return res.status(404).json({ error: "not found" });

  await writeDb(db);
  res.sendStatus(204);
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
