import api from './axiosInstance';

const BASE = '/api/v1/todos';

// GET /api/v1/todos  atau  /api/v1/todos?completed=true|false
export const getTodos = (filter) => {
  if (filter === 'active') return api.get(BASE, { params: { completed: false } });
  if (filter === 'completed') return api.get(BASE, { params: { completed: true } });
  return api.get(BASE);
};

// POST /api/v1/todos
export const createTodo = (payload) => api.post(BASE, payload);

// PUT /api/v1/todos/:id
export const updateTodo = (id, payload) => api.put(`${BASE}/${id}`, payload);

// DELETE /api/v1/todos/:id
export const deleteTodo = (id) => api.delete(`${BASE}/${id}`);
