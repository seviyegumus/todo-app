import { useEffect, useState } from "react";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import Login from "./components/Login";

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [todos, setTodos] = useState([]);

  // Uygulama açıldığında mevcut kullanıcıyı ve onun todo'larını yükle
  useEffect(() => {
    const savedUser = localStorage.getItem("currentUser");
    if (savedUser) {
      setCurrentUser(savedUser);
      const savedTodos = localStorage.getItem(`todos_${savedUser}`);
      if (savedTodos) setTodos(JSON.parse(savedTodos));
    }
  }, []);

  // Todos değiştiğinde sadece o kullanıcıya ait localStorage güncellenir
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(`todos_${currentUser}`, JSON.stringify(todos));
    }
  }, [todos, currentUser]);

  // Kullanıcı giriş yaptığında
  const handleLogin = (username) => {
    const users = JSON.parse(localStorage.getItem("users") || "[]");

    if (!users.includes(username)) {
      users.push(username);
      localStorage.setItem("users", JSON.stringify(users));
      localStorage.setItem(`todos_${username}`, JSON.stringify([]));
    }

    localStorage.setItem("currentUser", username);
    setCurrentUser(username);

    const userTodos = JSON.parse(localStorage.getItem(`todos_${username}`) || "[]");
    setTodos(userTodos);
  };

  // Çıkış işlemi
  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    setCurrentUser(null);
    setTodos([]);
  };

  // CRUD işlemleri
  const addTodo = (text) => {
    if (!text.trim()) return;
    const newTodo = { id: Date.now(), text, completed: false };
    setTodos((prev) => [...prev, newTodo]);
  };

  const toggleComplete = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const editTodo = (id, newText) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, text: newText } : todo))
    );
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  // Eğer kullanıcı giriş yapmadıysa login ekranı göster
  if (!currentUser) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>{currentUser}’in Todo Listesi</h1>
      <button
        onClick={handleLogout}
        style={{
          backgroundColor: "#ef4444",
          color: "white",
          border: "none",
          borderRadius: "8px",
          padding: "0.5rem 1rem",
          cursor: "pointer",
          marginBottom: "1rem",
        }}
      >
        Çıkış Yap
      </button>

      <TodoInput addTodo={addTodo} />
      <TodoList
        todos={todos}
        toggleComplete={toggleComplete}
        editTodo={editTodo}
        deleteTodo={deleteTodo}
      />
    </div>
  );
}

export default App;
