const FILTERS = [
  { key: 'all', label: 'Semua' },
  { key: 'active', label: 'Aktif' },
  { key: 'completed', label: 'Selesai' },
];

function FilterTabs({ current, onChange }) {
  return (
    <div className="folder-tabs">
      {FILTERS.map((f) => (
        <button
          key={f.key}
          className={`folder-tab ${current === f.key ? 'active' : ''}`}
          onClick={() => onChange(f.key)}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}

export default FilterTabs;
