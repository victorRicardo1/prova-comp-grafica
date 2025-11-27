let last = performance.now();
let frames = 0;
export function initFPS() {
  const el = document.getElementById("fps");
  if (!el) return;
}
export function updateFPS() {
  frames++;
  const now = performance.now();
  if (now - last >= 1000) {
    const el = document.getElementById("fps");
    if (el) el.innerText = frames.toString();
    frames = 0;
    last = now;
  }
}
