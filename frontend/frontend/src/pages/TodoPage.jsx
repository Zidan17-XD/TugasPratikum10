import { useCallback, useEffect, useState } from 'react';
import { getTodos, createTodo, updateTodo, deleteTodo } from '../api/todoApi';
import TodoForm from '../components/TodoForm';
import TodoList from '../components/TodoList';
import FilterTabs from '../components/FilterTabs';
import Loader from '../components/Loader';
import ErrorState from '../components/ErrorState';

function TodoPage() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');

  const [listLoading, setListLoading] = useState(true);
  const [listError, setListError] = useState(null);

  const [adding, setAdding] = useState(false);
  const [actionError, setActionError] = useState(null);
  const [busyIds, setBusyIds] = useState(new Set());

  const fetchTodos = useCallback(async (currentFilter) => {
    try {
      setListLoading(true);
      setListError(null);
      const res = await getTodos(currentFilter);
      setTodos(res.data);
    } catch (err) {
      setListError(err.response?.data?.message || 'Gagal mengambil data todo dari server.');
      setTodos([]);
    } finally {
      setListLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTodos(filter);
  }, [filter, fetchTodos]);

  const setBusy = (id, isBusy) => {
    setBusyIds((prev) => {
      const next = new Set(prev);
      if (isBusy) next.add(id);
      else next.delete(id);
      return next;
    });
  };

  // POST /api/v1/todos
  const handleAdd = async (payload) => {
    setAdding(true);
    setActionError(null);
    try {
      const res = await createTodo(payload);
      // Tambahkan ke list hanya jika sesuai dengan filter aktif
      if (filter === 'all' || (filter === 'active' && !res.data.completed)) {
        setTodos((prev) => [res.data, ...prev]);
      } else {
        await fetchTodos(filter);
      }
      return true;
    } catch (err) {
      setActionError(err.response?.data?.message || 'Gagal menambahkan todo baru.');
      return false;
    } finally {
      setAdding(false);
    }
  };

  // PUT /api/v1/todos/:id — toggle completed
  const handleToggle = async (todo) => {
    setBusy(todo.id, true);
    setActionError(null);
    const nextCompleted = !todo.completed;
    // Optimistic update
    setTodos((prev) =>
      prev.map((t) => (t.id === todo.id ? { ...t, completed: nextCompleted } : t)),
    );
    try {
      await updateTodo(todo.id, { completed: nextCompleted });
      if (filter !== 'all') {
        // Jika sedang difilter, refetch supaya item pindah kategori dengan benar
        fetchTodos(filter);
      }
    } catch (err) {
      // Rollback jika gagal
      setTodos((prev) =>
        prev.map((t) => (t.id === todo.id ? { ...t, completed: todo.completed } : t)),
      );
      setActionError(err.response?.data?.message || 'Gagal memperbarui status todo.');
    } finally {
      setBusy(todo.id, false);
    }
  };

  // DELETE /api/v1/todos/:id
  const handleDelete = async (id) => {
    setBusy(id, true);
    setActionError(null);
    const prevTodos = todos;
    setTodos((prev) => prev.filter((t) => t.id !== id));
    try {
      await deleteTodo(id);
    } catch (err) {
      setTodos(prevTodos);
      setActionError(err.response?.data?.message || 'Gagal menghapus todo.');
    } finally {
      setBusy(id, false);
    }
  };

  const activeCount = todos.filter((t) => !t.completed).length;

  return (
    <div className="app-shell">
      <header className="ledger-header">
        <div>
          <p className="kicker">Praktikum 10 · React + NestJS + Axios</p>
          <h1>Ledger — Todo App</h1>
        </div>
        <div className="count">
          <strong>{activeCount}</strong>
          belum selesai
        </div>
      </header>

      <TodoForm onSubmit={handleAdd} submitting={adding} />

      {actionError && (
        <p className="form-error" style={{ marginBottom: 12 }}>
          {actionError}
        </p>
      )}

      <FilterTabs current={filter} onChange={setFilter} />

      <div className="card-stack">
        {listLoading ? (
          <Loader label="Mengambil data todo..." />
        ) : listError ? (
          <ErrorState message={listError} onRetry={() => fetchTodos(filter)} />
        ) : (
          <TodoList
            todos={todos}
            onToggle={handleToggle}
            onDelete={handleDelete}
            busyIds={busyIds}
          />
        )}
      </div>
    </div>
  );
}

export default TodoPage;
