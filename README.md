# Dawoodal Akim, portfolio

Interior and architecture portfolio built with React and Vite. Original branding, navigation, portfolio content, desktop galleries and animations are retained. The project section now stacks images, controls and descriptions on phones/tablets so the entire image is visible without cropping.

## Run

Use Node.js 18+ (20+ recommended) and an internet connection for the first dependency install.

```sh
npm install
npm run dev       # development at http://localhost:5173
npm run build     # production build in /dist
npm run preview   # preview the build
```

Pannellum 2.5.7 is installed with the other npm dependencies. The viewer engine and CSS are loaded only when a tour is opened; there is no CDN runtime dependency. Serve via Vite or another HTTP(S) server, not by double-clicking index.html.

## Edit

- `src/data.js`: name, contacts, education, certifications, software icons and all project text.
- `src/assets/images/`: existing project gallery images. The file name is the key used in `data.js` (for example `r1.jpg`). Add a new image here and reference its name in a project's `pages` list.
- `src/components/Project.jsx`: existing project gallery and conditional tour button.
- `src/components/PanoramaViewer.jsx`: viewer lifecycle, loading, retry, zoom, fullscreen and scroll locking.
- `src/components/PanoramaControls.jsx` / `PanoramaLoading.jsx`: reusable controls and loading/error display.
- `src/panoramas.js`: local panorama asset resolver.
- `src/styles.css`: existing styling and responsive gallery/tour additions.

## Add a genuine 360° virtual tour

1. Export a **full-sphere 360° × 180° equirectangular** panorama from your renderer or 360 camera. In V-Ray, use a spherical/panorama camera with full 360° coverage. Do not resize or stretch a regular photograph to make a panorama.
2. Save as a JPEG, preferably 4096 × 2048 px (2:1). Compress for web delivery; a 2048 × 1024 fallback export is useful for older mobile GPUs.
3. Copy the JPEG to `src/assets/panoramas/`, e.g. `bedroom-360.jpg`.
4. Open `src/data.js`, find the desired existing project, and add these properties to that object's existing fields:

```js
panoramaImage: "bedroom-360.jpg",
panoramaYaw: 0,   // optional starting direction, degrees
panoramaPitch: 0, // optional starting tilt, degrees
```

Leave `title`, `pages`, `text`, etc. as they already are. Save, restart the dev server if needed, and rebuild before deploying. The matching project will show **Explore in 360°** automatically. To enable a kitchen, office, living room or dining room, repeat with that project's own filename. To remove a tour, delete its `panoramaImage` field. Missing filenames produce no button. A matching but corrupt/non-2:1 JPEG is rejected when opened, with a retry message; a 2:1 ratio alone does not prove a genuine sphere, so only assign correctly exported panoramas.

No genuine panorama was present in the supplied archive. No existing interior image has been substituted as a fake panorama, and no project is assigned a tour by default.

## Viewer behavior

- Mouse drag / one-finger touch rotation; scroll or pinch / +/- for zoom (Pannellum native interactions).
- Keyboard controls are available when the viewer has focus. Escape closes the tour (when not in native fullscreen).
- Exit Tour stays outside the interactive canvas; the page is scroll-locked until the dialog closes and focus returns to the original trigger.
- Fullscreen includes the title, exit and controls. Browsers without element fullscreen support (including some iPhone Safari versions) use the expanded viewport fallback instead of claiming native fullscreen.
- Loading and error overlays are displayed above the viewer; a failed load can be retried. The image is fetched on demand, validated, and the resulting local object URL is reused by Pannellum. Viewer instances and observers are cleaned up on close or source change.

## Verify before publishing

See `TESTING.md` for what was checked in the editing environment and the live-device checklist. A real panorama asset and a successful `npm install` are required for end-to-end WebGL tests.
