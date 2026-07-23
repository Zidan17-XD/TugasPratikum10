function Loader({ label = 'Memuat data...' }) {
  return (
    <div className="state-block">
      <div className="spinner" />
      <p>{label}</p>
    </div>
  );
}

export default Loader;
