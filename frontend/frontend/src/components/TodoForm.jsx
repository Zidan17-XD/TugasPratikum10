import { useState } from 'react';

const initialForm = {
  title: '',
  description: '',
  priority: 'medium',
  dueDate: '',
};

function TodoForm({ onSubmit, submitting }) {
  const [form, setForm] = useState(initialForm);
  const [validationError, setValidationError] = useState(null);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setValidationError(null);

    if (!form.title.trim()) {
      setValidationError('Judul todo tidak boleh kosong.');
      return;
    }

    const payload = {
      title: form.title.trim(),
      description: form.description.trim() || undefined,
      priority: form.priority,
      dueDate: form.dueDate || undefined,
    };

    const ok = await onSubmit(payload);
    if (ok) setForm(initialForm);
  };

  return (
    <form className="entry-form" onSubmit={handleSubmit}>
      <div className="row">
        <div className="field">
          <label htmlFor="title">Judul</label>
          <input
            id="title"
            type="text"
            placeholder="Contoh: Kerjakan laporan praktikum 10"
            value={form.title}
            onChange={handleChange('title')}
          />
        </div>
        <div className="field">
          <label htmlFor="priority">Prioritas</label>
          <select id="priority" value={form.priority} onChange={handleChange('priority')}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="dueDate">Tenggat</label>
          <input id="dueDate" type="date" value={form.dueDate} onChange={handleChange('dueDate')} />
        </div>
        <div className="field" style={{ gridColumn: '1 / -1' }}>
          <label htmlFor="description">Deskripsi (opsional)</label>
          <textarea
            id="description"
            rows={2}
            placeholder="Detail tambahan..."
            value={form.description}
            onChange={handleChange('description')}
          />
        </div>
      </div>
      <div className="actions">
        <span className="form-error">{validationError || ''}</span>
        <button className="btn btn-primary" type="submit" disabled={submitting}>
          {submitting ? 'Menyimpan...' : '+ Tambah Todo'}
        </button>
      </div>
    </form>
  );
}

export default TodoForm;
