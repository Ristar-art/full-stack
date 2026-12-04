export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className={todo.completed ? "done" : ""}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={(e) => onToggle(e.target.checked)}
      />
      <span>{todo.title}</span>
      <button className="delete" title="Delete" onClick={onDelete}>
        ✕
      </button>
    </li>
  );
}
