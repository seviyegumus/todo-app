import { useEffect, useState } from "react";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import Login from "./components/Login";
import {
  getTodosByUserId,
  createTodo,
  updateTodo,
  deleteTodoApi
} from "./services/api";

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all"); // all | active | completed
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (currentUser) {
      fetchTodos(currentUser.id);
    }
  }, [currentUser]);

  const fetchTodos = async (userId) => {
    setLoading(true);
    setError("");
    try {
      const data = await getTodosByUserId(userId);
      setTodos(data);
    } catch (err) {
      setError("Todo listesi yüklenemedi.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (user) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setTodos([]);
  };

  const addTodoHandler = async (text) => {
    if (!text.trim()) return;
    const newTodo = {
      userId: currentUser.id,
      text,
      completed: false,
      priority: "medium",
      dueDate: null
    };
    try {
      const created = await createTodo(newTodo);
      setTodos((prev) => [...prev, created]);
    } catch {
      setError("Todo eklenemedi.");
    }
  };

  const toggleComplete = async (id) => {
    const todo = todos.find((t) => t.id === id);
    if (!todo) return;
    try {
      const updated = await updateTodo(id, { ...todo, completed: !todo.completed });
      setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)));
    } catch {
      setError("Güncelleme başarısız.");
    }
  };

  const editTodo = async (id, newText) => {
    const todo = todos.find((t) => t.id === id);
    if (!todo) return;
    try {
      const updated = await updateTodo(id, { ...todo, text: newText });
      setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)));
    } catch {
      setError("Güncelleme başarısız.");
    }
  };

  const deleteTodo = async (id) => {
    try {
      await deleteTodoApi(id);
      setTodos((prev) => prev.filter((t) => t.id !== id));
    } catch {
      setError("Silme işlemi başarısız.");
    }
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true; // all
  });

  if (!currentUser) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>{currentUser.username}’in Todo Listesi</h1>
      <button
        onClick={handleLogout}
        style={{
          backgroundColor: "#ef4444",
          color: "white",
          border: "none",
          borderRadius: "8px",
          padding: "0.5rem 1rem",
          cursor: "pointer",
          marginBottom: "1rem"
        }}
      >
        Çıkış Yap
      </button>

      {/* Filtre Butonları */}
      <div style={{ margin: "1rem 0", display: "flex", gap: "0.5rem", justifyContent: "center" }}>
        {["all", "active", "completed"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: "0.5rem 1rem",
              borderRadius: "8px",
              border: "none",
              cursor: "pointer",
              backgroundColor: filter === f ? "#4f46e5" : "#e0e0e0", // aktif mor, diğerleri gri
              color: filter === f ? "#fff" : "#111827",
              fontWeight: filter === f ? "600" : "500",
              transition: "0.2s"
            }}
          >
            {f === "all" ? "Tümü" : f === "active" ? "Aktif" : "Tamamlanmış"}
          </button>
        ))}
      </div>

      <TodoInput addTodo={addTodoHandler} />

      {loading && <p>Yükleniyor...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <TodoList
        todos={filteredTodos}
        toggleComplete={toggleComplete}
        editTodo={editTodo}
        deleteTodo={deleteTodo}
      />
    </div>
  );
}

export default App;
