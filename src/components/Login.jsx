// src/components/Login.jsx
import { useState } from "react";
import { useCookies } from "react-cookie";
import { getUserByCredentials, createUser, getUserByUsername } from "../services/api";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [, setCookie] = useCookies(["currentUser"]);

  const handleRegister = async () => {
    if (!username.trim() || !password) {
      setError("Kullanıcı adı ve şifre girin.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const existing = await getUserByUsername(username);
      if (existing) {
        setError("Bu kullanıcı adı zaten alınmış.");
        return;
      }
      const newUser = await createUser({ username, password });
      setCookie("currentUser", JSON.stringify({ id: newUser.id, username: newUser.username }), { path: "/", maxAge: 60 * 60 * 24 * 7 });
      onLogin({ id: newUser.id, username: newUser.username });
    } catch (err) {
      console.error(err);
      setError("Kayıt sırasında bir hata oluştu.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async () => {
    if (!username.trim() || !password) {
      setError("Kullanıcı adı ve şifre girin.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const user = await getUserByCredentials(username, password);
      if (!user) {
        setError("Kullanıcı adı veya şifre hatalı.");
        return;
      }
      setCookie("currentUser", JSON.stringify({ id: user.id, username: user.username }), { path: "/", maxAge: 60 * 60 * 24 * 7 });
      onLogin({ id: user.id, username: user.username });
    } catch (err) {
      console.error(err);
      setError("Giriş sırasında bir hata oluştu.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h2>Todo App’e Hoş Geldin 👋</h2>

      <input
        placeholder="Kullanıcı adını gir"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        style={styles.input}
      />
      <input
        type="password"
        placeholder="Şifre"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={styles.input}
      />

      <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 10 }}>
        <button onClick={handleLogin} style={styles.button} disabled={loading}>
          {loading ? "Giriş yapılıyor..." : "Giriş Yap"}
        </button>
        <button onClick={handleRegister} style={{ ...styles.button, backgroundColor: "#10b981" }} disabled={loading}>
          {loading ? "Kayıt..." : "Kayıt Ol"}
        </button>
      </div>

      {error && <p style={{ color: "red", marginTop: 8 }}>{error}</p>}
    </div>
  );
}

const styles = {
  container: { maxWidth: 360, margin: "40px auto", padding: 20, background: "rgba(255,255,255,0.92)", borderRadius: 10, textAlign: "center" },
  input: { display: "block", width: "100%", padding: 10, marginTop: 10, borderRadius: 6, border: "1px solid #ccc" },
  button: { padding: "8px 12px", borderRadius: 8, backgroundColor: "#4f46e5", color: "#fff", border: "none", cursor: "pointer" }
};

export default Login;
