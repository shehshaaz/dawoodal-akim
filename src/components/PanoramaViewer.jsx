import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import PanoramaControls from './PanoramaControls.jsx';
import PanoramaLoading from './PanoramaLoading.jsx';

// Load the engine and its styles only when a visitor opens a tour.
const loadEngine = async () => {
  await Promise.all([import('pannellum/build/pannellum.js'), import('pannellum/build/pannellum.css')]);
  if (!window.pannellum?.viewer) throw new Error('The panorama engine is unavailable. Please reload and try again.');
  return window.pannellum;
};

// The original download is reused by Pannellum via a blob URL, not fetched twice.
async function checkImage(url, signal) {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error('The panorama image is unavailable. Please try again.');
  const blob = await response.blob();
  const objectUrl = URL.createObjectURL(blob);
  try {
    const image = new Image();
    image.src = objectUrl;
    await image.decode();
    if (signal.aborted) throw new DOMException('Aborted', 'AbortError');
    if (Math.abs(image.naturalWidth / image.naturalHeight - 2) > 0.005) {
      throw new Error('This tour requires a full 2:1 equirectangular panorama.');
    }
    return objectUrl;
  } catch (error) {
    URL.revokeObjectURL(objectUrl);
    throw error;
  }
}

export default function PanoramaViewer({ project, image, onClose }) {
  const dialogRef = useRef(null);
  const mountRef = useRef(null);
  const shellRef = useRef(null);
  const viewerRef = useRef(null);
  const closeRef = useRef(null);
  const [attempt, setAttempt] = useState(0);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState('');
  const [fullscreen, setFullscreen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [nativeFullscreen, setNativeFullscreen] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    const shell = shellRef.current;
    const previousFocus = document.activeElement;
    const scroll = window.scrollY;
    const body = document.body;
    const saved = { position: body.style.position, top: body.style.top, width: body.style.width, overflow: body.style.overflow };
    const root = document.documentElement;
    const savedBehavior = root.style.scrollBehavior;
    dialog.showModal();
    Object.assign(body.style, { position: 'fixed', top: `-${scroll}px`, width: '100%', overflow: 'hidden' });
    closeRef.current?.focus({ preventScroll: true });
    setNativeFullscreen(Boolean(document.fullscreenEnabled && shell.requestFullscreen));
    const sync = () => setFullscreen(document.fullscreenElement === shell);
    document.addEventListener('fullscreenchange', sync);
    return () => {
      document.removeEventListener('fullscreenchange', sync);
      if (document.fullscreenElement === shell) document.exitFullscreen().catch(() => {});
      if (dialog.open) dialog.close();
      Object.assign(body.style, saved);
      root.style.scrollBehavior = 'auto';
      window.scrollTo(0, scroll);
      previousFocus?.focus?.({ preventScroll: true });
      root.style.scrollBehavior = savedBehavior;
    };
  }, []);

  useEffect(() => {
    let disposed = false;
    let viewer;
    let objectUrl;
    const controller = new AbortController();
    const mount = mountRef.current;
    // Use a fresh element for each attempt so late engine events cannot mutate a new tour.
    const host = document.createElement('div');
    host.className = 'tour-engine';
    mount.appendChild(host);
    setReady(false);
    setError('');
    const fail = (message) => {
      if (disposed) return;
      setReady(false);
      setError(message);
    };
    const timer = window.setTimeout(() => {
      controller.abort();
      fail('The panorama is taking too long to load. Check your connection and retry.');
    }, 45000);
    const loaded = () => {
      if (disposed || controller.signal.aborted) return;
      clearTimeout(timer);
      setReady(true);
      setError('');
    };
    const failed = () => {
      clearTimeout(timer);
      if (!controller.signal.aborted) fail('The image could not be rendered. Check that it is a valid panorama and your browser supports WebGL.');
    };
    const observer = new ResizeObserver(() => {
      if (!disposed && viewer?.isLoaded()) viewer.resize();
    });
    observer.observe(mount);
    (async () => {
      try {
        const engine = await loadEngine();
        if (disposed || controller.signal.aborted) return;
        objectUrl = await checkImage(image, controller.signal);
        if (disposed || controller.signal.aborted) { URL.revokeObjectURL(objectUrl); return; }
        viewer = engine.viewer(host, {
          type: 'equirectangular', panorama: objectUrl, autoLoad: true,
          showControls: false, showZoomCtrl: false, showFullscreenCtrl: false,
          draggable: true, mouseZoom: true, keyboardZoom: true, compass: false,
          haov: 360, vaov: 180, ignoreGPanoXMP: true, escapeHTML: true,
          hfov: 100, minHfov: 40, maxHfov: 120,
          yaw: project.panoramaYaw ?? 0, pitch: project.panoramaPitch ?? 0
        });
        viewerRef.current = viewer;
        viewer.on('load', loaded);
        viewer.on('error', failed);
        if (viewer.isLoaded()) loaded();
      } catch (err) {
        clearTimeout(timer);
        if (!controller.signal.aborted) fail(err?.message || 'Please try again.');
      }
    })();
    return () => {
      disposed = true;
      controller.abort();
      clearTimeout(timer);
      observer.disconnect();
      if (viewer) {
        viewer.off('load', loaded);
        viewer.off('error', failed);
        viewer.destroy();
      }
      if (viewerRef.current === viewer) viewerRef.current = null;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      host.remove();
    };
  }, [image, attempt, project.panoramaYaw, project.panoramaPitch]);

  const zoom = (delta) => {
    const viewer = viewerRef.current;
    if (ready && viewer?.isLoaded()) viewer.setHfov(viewer.getHfov() + delta, 180);
  };
  const toggleFullscreen = async () => {
    const shell = shellRef.current;
    if (document.fullscreenElement === shell) {
      try { await document.exitFullscreen(); } catch { /* Browser controls can exit fullscreen. */ }
    } else if (expanded) {
      setExpanded(false);
    } else if (nativeFullscreen) {
      try { await shell.requestFullscreen(); } catch { setExpanded(true); }
    } else {
      // iPhone Safari and embedded browsers may not support element fullscreen.
      setExpanded(true);
    }
  };
  return createPortal(
    <dialog ref={dialogRef} className={`tour-dialog${expanded ? ' tour-expanded' : ''}`} aria-label={`${project.title} — virtual tour`} onCancel={(event) => { event.preventDefault(); if (expanded) setExpanded(false); else if (!document.fullscreenElement) onClose(); }}>
      <div className="tour-shell" ref={shellRef}>
      <header className="tour-header">
        <div className="tour-heading"><span>360° Virtual Tour</span><h2>{project.title}</h2></div>
        <button ref={closeRef} className="tour-exit" type="button" onClick={onClose}>Exit Tour <span aria-hidden="true">×</span></button>
      </header>
      <div className="tour-stage">
        <div className="tour-mount" ref={mountRef} aria-label="Interactive 360 degree panorama" aria-busy={!ready && !error} />
        {!ready && <PanoramaLoading error={error} onRetry={() => { setReady(false); setError(''); setAttempt((value) => value + 1); }} />}
      </div>
      <footer className="tour-footer">
        <p className="tour-instruction"><span className="tour-desktop-instruction">Drag to explore 360°</span><span className="tour-touch-instruction">Swipe to explore 360°</span></p>
        <PanoramaControls ready={ready} onZoom={zoom} onFullscreen={toggleFullscreen} fullscreen={fullscreen || expanded} nativeFullscreen={nativeFullscreen}/>
      </footer>
      </div>
    </dialog>, document.body
  );
}
