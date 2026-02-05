import axios from 'axios';

const API_BASE_URL = 'http://localhost:4000';

export async function fetchTodos() {
  const res = await axios.get(`${API_BASE_URL}/todos`);
  return res.data;
}

export async function createTodo(title) {
  const res = await axios.post(`${API_BASE_URL}/todos`, { title });
  return res.data;
}

export async function updateTodo(id, data) {
  const res = await axios.patch(`${API_BASE_URL}/todos/${id}`, data);
  return res.data;
}

export async function deleteTodo(id) {
  const res = await axios.delete(`${API_BASE_URL}/todos/${id}`);
  return res.data;
}

