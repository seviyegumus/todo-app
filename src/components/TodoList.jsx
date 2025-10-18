// src/components/TodoList.jsx
import { useState } from "react";

function priorityColor(priority) {
  if (priority === "high") return "#f87171";
  if (priority === "medium") return "#fbbf24";
  return "#60a5fa";
}

function TodoList({ todos, toggleComplete, editTodo, deleteTodo }) {
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  const [editPriority, setEditPriority] = useState("low");
  const [editDueDate, setEditDueDate] = useState("");

  const startEdit = (todo) => {
    setEditingId(todo.id);
    setEditText(todo.text || "");
    setEditPriority(todo.priority || "low");
    setEditDueDate(todo.dueDate ? todo.dueDate.slice(0, 10) : "");
  };

  const saveEdit = (id) => {
    if (!editText.trim()) return;
    editTodo(id, editText, editPriority, editDueDate ? new Date(editDueDate).toISOString() : null);
    setEditingId(null);
  };

  const isPast = (dueDate) => {
    if (!dueDate) return false;
    return new Date(dueDate) < new Date();
  };

  return (
    <ul style={{ listStyle: "none", padding: 0, maxWidth: 700, margin: "0 auto" }}>
      {todos.map((todo) => (
        <li key={todo.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8, padding: 12, borderRadius: 8, background: "#fff", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
          {editingId === todo.id ? (
            <div style={{ flex: 1, display: "flex", gap: 8, alignItems: "center" }}>
              <input value={editText} onChange={(e) => setEditText(e.target.value)} style={{ flex: 1, padding: 8, borderRadius: 6 }} />
              <select value={editPriority} onChange={(e) => setEditPriority(e.target.value)} style={{ padding: 8, borderRadius: 6 }}>
                <option value="low">Düşük</option>
                <option value="medium">Orta</option>
                <option value="high">Yüksek</option>
              </select>
              <input type="date" value={editDueDate} onChange={(e) => setEditDueDate(e.target.value)} style={{ padding: 8, borderRadius: 6 }} />
              <button onClick={() => saveEdit(todo.id)}>Kaydet</button>
              <button onClick={() => setEditingId(null)}>İptal</button>
            </div>
          ) : (
            <>
              <div style={{ display: "flex", alignItems: "center", gap: 12, flex: 1 }}>
                <input type="checkbox" checked={!!todo.completed} onChange={() => toggleComplete(todo.id)} />
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <span style={{ textDecoration: todo.completed ? "line-through" : "none", fontWeight: 500 }}>{todo.text}</span>
                  <small>
                    {todo.dueDate && (
                      <span style={{ color: isPast(todo.dueDate) ? "red" : "#666" }}>
                        {new Date(todo.dueDate).toLocaleDateString()}
                      </span>
                    )}
                  </small>
                </div>
              </div>

              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <span style={{ width: 12, height: 12, borderRadius: 6, background: priorityColor(todo.priority), display: "inline-block" }} title={todo.priority}></span>
                <button onClick={() => startEdit(todo)}>Düzenle</button>
                <button onClick={() => deleteTodo(todo.id)} style={{ color: "#ef4444" }}>Sil</button>
              </div>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}

export default TodoList;
