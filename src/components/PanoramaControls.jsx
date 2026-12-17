export default function PanoramaControls({ ready, onZoom, onFullscreen, fullscreen, nativeFullscreen }) {
  return (
    <div className="tour-controls" aria-label="Panorama controls">
      <div className="tour-zoom">
        <button type="button" disabled={!ready} onClick={() => onZoom(-12)} aria-label="Zoom in" title="Zoom in">+</button>
        <button type="button" disabled={!ready} onClick={() => onZoom(12)} aria-label="Zoom out" title="Zoom out">−</button>
      </div>
      <button type="button" className="tour-fullscreen" aria-pressed={fullscreen} onClick={onFullscreen}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d={fullscreen ? 'M9 3v6H3m12-6v6h6M3 15h6v6m12-6h-6v6' : 'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6'}/></svg>
        <span>{fullscreen ? 'Exit fullscreen' : nativeFullscreen ? 'Fullscreen' : 'Expand tour'}</span>
      </button>
    </div>
  );
}
