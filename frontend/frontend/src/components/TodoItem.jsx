function formatDate(dateStr) {
  if (!dateStr) return null;
  try {
    return new Date(dateStr).toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return dateStr;
  }
}

function TodoItem({ todo, onToggle, onDelete, busy }) {
  const due = formatDate(todo.dueDate);

  return (
    <div className={`todo-card ${todo.completed ? 'done' : ''}`}>
      <div className="card-actions">
        <button
          className="icon-btn"
          title="Hapus todo"
          onClick={() => onDelete(todo.id)}
          disabled={busy}
        >
          ✕
        </button>
      </div>

      <div className="todo-top">
        <button
          className={`check-stamp ${todo.completed ? 'checked' : ''}`}
          onClick={() => onToggle(todo)}
          disabled={busy}
          title={todo.completed ? 'Tandai belum selesai' : 'Tandai selesai'}
        >
          {todo.completed ? '✓' : ''}
        </button>
        <div style={{ flex: 1 }}>
          <p className="todo-title">{todo.title}</p>
          {todo.description && <p className="todo-desc">{todo.description}</p>}
          <div className="todo-meta">
            {todo.priority && <span className={`tag ${todo.priority}`}>{todo.priority}</span>}
            {due && <span className="due-date">jatuh tempo: {due}</span>}
          </div>
        </div>
      </div>

      {todo.completed && <span className="stamp-done">SELESAI</span>}
    </div>
  );
}

export default TodoItem;
