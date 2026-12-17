export default function PanoramaLoading({ error, onRetry }) {
  return (
    <div className="tour-loading">
      {error ? (
        <><p className="tour-loading-title" role="alert">The virtual tour could not be loaded.</p><p className="tour-loading-detail">{error}</p><button type="button" onClick={onRetry}>Retry</button></>
      ) : (
        <div role="status" aria-live="polite"><span className="tour-spinner" aria-hidden="true"/><p className="tour-loading-title">Preparing your virtual experience...</p></div>
      )}
    </div>
  );
}
