// src/components/TodoInput.jsx
import { useState } from "react";

function TodoInput({ addTodo }) {
  const [text, setText] = useState("");
  const [priority, setPriority] = useState("low");
  const [dueDate, setDueDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    addTodo(text, priority, dueDate ? new Date(dueDate).toISOString() : null);
    setText("");
    setPriority("low");
    setDueDate("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 12, display: "flex", gap: 8, justifyContent: "center", alignItems: "center", flexWrap: "wrap" }}>
      <input
        type="text"
        placeholder="Yeni görev ekle..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ padding: "8px 10px", borderRadius: 8, border: "1px solid #ccc", minWidth: 200 }}
      />

      <select value={priority} onChange={(e) => setPriority(e.target.value)} style={{ padding: "8px", borderRadius: 8 }}>
        <option value="low">Düşük</option>
        <option value="medium">Orta</option>
        <option value="high">Yüksek</option>
      </select>

      <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} style={{ padding: "8px", borderRadius: 8 }} />

      <button type="submit" style={{ padding: "8px 12px", borderRadius: 8, backgroundColor: "#4f46e5", color: "#fff", border: "none", cursor: "pointer" }}>
        Ekle
      </button>
    </form>
  );
}

export default TodoInput;
