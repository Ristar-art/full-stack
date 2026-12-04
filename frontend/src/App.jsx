import { useEffect, useState } from "react";
import TodoItem from "./TodoItem.jsx";

const API_URL = "/api/todos";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  async function request(url, options) {
    try {
      setError("");
      const res = await fetch(url, options);
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      return res.status === 204 ? null : res.json();
    } catch (err) {
      setError("Could not reach the server. Is the backend running?");
      throw err;
    }
  }

  async function loadTodos() {
    setTodos(await request(API_URL));
  }

  useEffect(() => {
    loadTodos().catch(() => {});
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    const todo = await request(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: trimmed }),
    });
    setTodos((prev) => [...prev, todo]);
    setTitle("");
  }

  async function toggleTodo(id, completed) {
    const updated = await request(`${API_URL}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed }),
    });
    setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)));
  }

  async function deleteTodo(id) {
    await request(`${API_URL}/${id}`, { method: "DELETE" });
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <main className="card">
      <h1>Todo List</h1>

      <form onSubmit={(e) => handleSubmit(e).catch(() => {})}>
        <input
          type="text"
          placeholder="What needs doing?"
          autoComplete="off"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      {error && <p className="error">{error}</p>}

      <ul>
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={(completed) => toggleTodo(todo.id, completed).catch(() => {})}
            onDelete={() => deleteTodo(todo.id).catch(() => {})}
          />
        ))}
      </ul>

      {todos.length === 0 && !error && <p className="muted">Nothing to do yet.</p>}
    </main>
  );
}
