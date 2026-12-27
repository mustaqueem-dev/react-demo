import { useState } from 'react';
import './App.css';

// Temporary in-memory initial data (no database or localStorage)
const INITIAL_TODOS = [
  { id: 1, text: 'Build multi-stage Dockerfile', completed: true },
  { id: 2, text: 'Deploy react-demo with Nginx', completed: false },
  { id: 3, text: 'Test todo app in browser', completed: false },
];

export default function App() {
  // All todos live purely in React state (resets on page refresh)
  const [todos, setTodos] = useState(INITIAL_TODOS);
  const [newTodo, setNewTodo] = useState('');
  const [filter, setFilter] = useState('all'); // 'all' | 'active' | 'completed'
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');

  const handleAddTodo = (e) => {
    e.preventDefault();
    const trimmed = newTodo.trim();
    if (!trimmed) return;

    setTodos((prev) => [
      { id: Date.now(), text: trimmed, completed: false },
      ...prev,
    ]);
    setNewTodo('');
  };

  const handleToggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleDeleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setEditingText('');
    }
  };

  const startEditing = (todo) => {
    setEditingId(todo.id);
    setEditingText(todo.text);
  };

  const saveEdit = (id) => {
    const trimmed = editingText.trim();
    if (!trimmed) {
      setEditingId(null);
      setEditingText('');
      return;
    }

    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, text: trimmed } : todo))
    );
    setEditingId(null);
    setEditingText('');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingText('');
  };

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((todo) => !todo.completed));
  };

  const completedCount = todos.filter((t) => t.completed).length;
  const activeCount = todos.length - completedCount;

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  return (
    <main className="app-shell">
      <section className="todo-card" aria-label="Todo application">
        <header className="header">
          <div>
            <h1 className="title">react-demo</h1>
            <p className="subtitle">Simple Todo App</p>
          </div>
          <span className="badge">In-Memory Only</span>
        </header>

        <form className="add-form" onSubmit={handleAddTodo}>
          <input
            type="text"
            className="todo-input"
            placeholder="Add a new task..."
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            aria-label="New todo text"
          />
          <button
            type="submit"
            className="btn btn-primary"
            disabled={!newTodo.trim()}
          >
            Add
          </button>
        </form>

        <div className="toolbar">
          <div className="filters" role="tablist" aria-label="Filter todos">
            {[
              { key: 'all', label: 'All', count: todos.length },
              { key: 'active', label: 'Active', count: activeCount },
              { key: 'completed', label: 'Completed', count: completedCount },
            ].map((item) => (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={filter === item.key}
                className={`filter-btn ${filter === item.key ? 'active' : ''}`}
                onClick={() => setFilter(item.key)}
              >
                {item.label}
                <span className="count-pill">({item.count})</span>
              </button>
            ))}
          </div>

          <span className="stats">
            {activeCount} {activeCount === 1 ? 'item' : 'items'} left
          </span>
        </div>

        {filteredTodos.length === 0 ? (
          <div className="empty-state">
            {todos.length === 0
              ? 'No todos yet. Add one above!'
              : `No ${filter} todos.`}
          </div>
        ) : (
          <ul className="todo-list">
            {filteredTodos.map((todo) => (
              <li
                key={todo.id}
                className={`todo-item ${todo.completed ? 'completed' : ''}`}
              >
                <div className="todo-main">
                  <input
                    type="checkbox"
                    className="checkbox"
                    checked={todo.completed}
                    onChange={() => handleToggleTodo(todo.id)}
                    aria-label={`Mark "${todo.text}" as ${
                      todo.completed ? 'active' : 'completed'
                    }`}
                  />

                  {editingId === todo.id ? (
                    <input
                      type="text"
                      className="edit-input"
                      value={editingText}
                      autoFocus
                      onChange={(e) => setEditingText(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') saveEdit(todo.id);
                        if (e.key === 'Escape') cancelEdit();
                      }}
                      aria-label="Edit todo text"
                    />
                  ) : (
                    <span className="todo-text">{todo.text}</span>
                  )}
                </div>

                <div className="todo-actions">
                  {editingId === todo.id ? (
                    <>
                      <button
                        type="button"
                        className="btn btn-ghost"
                        onClick={() => saveEdit(todo.id)}
                      >
                        Save
                      </button>
                      <button
                        type="button"
                        className="btn btn-ghost"
                        onClick={cancelEdit}
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        className="btn btn-ghost"
                        onClick={() => startEditing(todo)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn-ghost btn-danger-ghost"
                        onClick={() => handleDeleteTodo(todo.id)}
                      >
                        Delete
                      </button>
                    </>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}

        <footer className="footer">
          <p className="note">
            Data is stored in React state only — refreshing clears changes.
          </p>
          {completedCount > 0 && (
            <button
              type="button"
              className="btn btn-ghost btn-danger-ghost"
              onClick={clearCompleted}
            >
              Clear completed
            </button>
          )}
        </footer>
      </section>
    </main>
  );
}
