// src/services/api.js
import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:3001";

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    "Content-Type": "application/json"
  },
  timeout: 30000
});

/* --- Users --- */
export async function getUserByCredentials(username, password) {
  try {
    const res = await api.get("/users", { params: { username, password } });
    return Array.isArray(res.data) && res.data.length ? res.data[0] : null;
  } catch (err) {
    // propagate
    throw err;
  }
}

export async function createUser({ username, password }) {
  try {
    const res = await api.post("/users", { username, password });
    return res.data;
  } catch (err) {
    throw err;
  }
}

export async function getUserByUsername(username) {
  try {
    const res = await api.get("/users", { params: { username } });
    return Array.isArray(res.data) && res.data.length ? res.data[0] : null;
  } catch (err) {
    throw err;
  }
}

/* --- Todos --- */
export async function getTodosByUserId(userId) {
  try {
    const res = await api.get("/todos", { params: { userId, _sort: "id", _order: "asc" } });
    return res.data;
  } catch (err) {
    throw err;
  }
}

export async function createTodo(todo) {
  try {
    const res = await api.post("/todos", todo);
    return res.data;
  } catch (err) {
    throw err;
  }
}

export async function updateTodo(id, updated) {
  try {
    const res = await api.put(`/todos/${id}`, updated);
    return res.data;
  } catch (err) {
    throw err;
  }
}

export async function deleteTodoApi(id) {
  try {
    const res = await api.delete(`/todos/${id}`);
    return res.data;
  } catch (err) {
    throw err;
  }
}
