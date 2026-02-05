import React, { useEffect, useState } from 'react';
import { fetchTodos, createTodo, updateTodo, deleteTodo } from './api';

function App() {
  const [todos, setTodos] = useState([]);
  const [newTitle, setNewTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadTodos = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await fetchTodos();
      setTodos(data);
    } catch (err) {
      console.error(err);
      setError('โหลดรายการไม่สำเร็จ');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTodos();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    const title = newTitle.trim();
    if (!title) return;
    try {
      setError('');
      const created = await createTodo(title);
      setTodos((prev) => [...prev, created]);
      setNewTitle('');
    } catch (err) {
      console.error(err);
      setError('เพิ่มรายการไม่สำเร็จ');
    }
  };

  const handleToggle = async (todo) => {
    try {
      setError('');
      const updated = await updateTodo(todo.id, { completed: !todo.completed });
      setTodos((prev) => prev.map((t) => (t.id === todo.id ? updated : t)));
    } catch (err) {
      console.error(err);
      setError('อัปเดตสถานะไม่สำเร็จ');
    }
  };

  const handleDelete = async (id) => {
    try {
      setError('');
      await deleteTodo(id);
      setTodos((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      console.error(err);
      setError('ลบรายการไม่สำเร็จ');
    }
  };

  return (
    <div className="app-container">
      <div className="app-card">
        <h1 className="title">Todo List</h1>
        <form className="todo-form" onSubmit={handleAdd}>
          <input
            className="todo-input"
            type="text"
            placeholder="พิมพ์งานที่ต้องทำ..."
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />
          <button className="todo-button" type="submit">
            เพิ่ม
          </button>
        </form>

        {error && <div className="error">{error}</div>}

        <div className="list-header">
          <span>รายการ</span>
          <button className="reload-button" type="button" onClick={loadTodos}>
            รีเฟรช
          </button>
        </div>

        {loading ? (
          <div className="loading">กำลังโหลด...</div>
        ) : todos.length === 0 ? (
          <div className="empty">ยังไม่มีงานที่ต้องทำ</div>
        ) : (
          <ul className="todo-list">
            {([...todos]
              .sort((a, b) => {
                // งานที่ยังไม่เสร็จ (completed === false) อยู่บน, ที่เสร็จแล้วอยู่ล่าง
                if (a.completed === b.completed) return 0;
                return a.completed ? 1 : -1;
              })
            ).map((todo) => (
              <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                <label className="todo-label">
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => handleToggle(todo)}
                  />
                  <span>{todo.title}</span>
                </label>
                <button
                  className="delete-button"
                  type="button"
                  onClick={() => handleDelete(todo.id)}
                >
                  ลบ
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;

