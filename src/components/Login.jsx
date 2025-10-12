import { useState, useEffect } from "react";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [users, setUsers] = useState([]);

  // Sayfa yüklenince kayıtlı kullanıcıları getir
  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    setUsers(storedUsers);
  }, []);

  // Giriş veya kayıt işlemi
  const handleLogin = () => {
    if (!username.trim()) return alert("Lütfen bir kullanıcı adı girin!");

    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];

    // Yeni kullanıcıysa listeye ekle
    if (!storedUsers.includes(username)) {
      storedUsers.push(username);
      localStorage.setItem("users", JSON.stringify(storedUsers));
      localStorage.setItem(`todos_${username}`, JSON.stringify([]));
    }

    // Giriş yapan kullanıcıyı kaydet
    localStorage.setItem("currentUser", username);
    onLogin(username);
  };

  // Var olan kullanıcıya tıklayınca otomatik giriş
  const handleSelectUser = (user) => {
    localStorage.setItem("currentUser", user);
    onLogin(user);
  };

  // Kullanıcı silme işlemi
  const handleDeleteUser = (userToDelete) => {
    if (!confirm(`${userToDelete} adlı kullanıcıyı silmek istediğine emin misin?`))
      return;

    const updatedUsers = users.filter((u) => u !== userToDelete);
    setUsers(updatedUsers);
    localStorage.setItem("users", JSON.stringify(updatedUsers));

    // O kullanıcıya ait todos verisini de sil
    localStorage.removeItem(`todos_${userToDelete}`);

    // Eğer silinen kullanıcı giriş yapmışsa, çıkış yaptır
    const currentUser = localStorage.getItem("currentUser");
    if (currentUser === userToDelete) {
      localStorage.removeItem("currentUser");
    }

    alert(`${userToDelete} adlı kullanıcı silindi.`);
  };

  return (
    <div style={styles.container}>
      <h2>Todo App’e Hoş Geldin 👋</h2>

      <input
        type="text"
        placeholder="Kullanıcı adını gir"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        style={styles.input}
      />

      <button onClick={handleLogin} style={styles.button}>
        Giriş Yap / Kayıt Ol
      </button>

      {users.length > 0 && (
        <div style={styles.userList}>
          <h3>Kayıtlı Kullanıcılar</h3>
          <ul style={{ padding: 0 }}>
            {users.map((user, index) => (
              <li key={index} style={styles.userItem}>
                <span
                  onClick={() => handleSelectUser(user)}
                  style={styles.username}
                >
                  {user}
                </span>
                <button
                  onClick={() => handleDeleteUser(user)}
                  style={styles.deleteButton}
                  title="Kullanıcıyı sil"
                >
                  ❌
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "350px",
    margin: "50px auto",
    textAlign: "center",
    background: "#f9f9f9",
    padding: "25px",
    borderRadius: "10px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
  },
  input: {
    width: "100%",
    padding: "10px",
    margin: "10px 0",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  button: {
    width: "100%",
    padding: "10px",
    backgroundColor: "#4f46e5",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  userList: {
    marginTop: "20px",
    textAlign: "left",
  },
  userItem: {
    listStyle: "none",
    padding: "8px 10px",
    margin: "5px 0",
    backgroundColor: "#e0e7ff",
    borderRadius: "5px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  username: {
    cursor: "pointer",
    flex: 1,
  },
  deleteButton: {
    border: "none",
    background: "transparent",
    cursor: "pointer",
    fontSize: "18px",
    color: "#dc2626",
  },
};

export default Login;
