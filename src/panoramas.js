// Vite resolves existing local assets without fetching their image bytes.
// A missing filename never creates a tour button. Keep panoramas separate from gallery photos.
const files = import.meta.glob('./assets/panoramas/*.{jpg,jpeg,JPG,JPEG}', {
  eager: true, query: '?url', import: 'default'
});

export function getPanoramaImage(filename) {
  if (typeof filename !== 'string' || !filename.trim()) return undefined;
  return files[`./assets/panoramas/${filename.trim()}`];
}
