import TodoItem from './TodoItem';

function TodoList({ todos, onToggle, onDelete, busyIds }) {
  if (todos.length === 0) {
    return (
      <div className="state-block">
        <p>Belum ada todo di kategori ini.</p>
      </div>
    );
  }

  return (
    <div>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          busy={busyIds.has(todo.id)}
        />
      ))}
    </div>
  );
}

export default TodoList;
