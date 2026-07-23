function ErrorState({ message, onRetry }) {
  return (
    <div className="state-block error">
      <h3>⚠ Gagal memuat data</h3>
      <p>{message || 'Terjadi kesalahan saat menghubungi server.'}</p>
      {onRetry && (
        <button className="btn btn-ghost" onClick={onRetry}>
          Coba lagi
        </button>
      )}
    </div>
  );
}

export default ErrorState;
