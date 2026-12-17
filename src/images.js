// Loads every file in src/assets/images and exposes it by file name (e.g. IMG.r1 -> r1.jpg)
const files = import.meta.glob("./assets/images/*.jpg", { eager: true, import: "default" });
export const IMG = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split("/").pop().replace(".jpg", ""), url])
);
