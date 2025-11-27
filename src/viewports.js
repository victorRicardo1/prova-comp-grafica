export function initViewports(state) {
  window.addEventListener("resize", () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    state.renderer.setSize(w, h);

    state.cameraMain.aspect = w / h;
    state.cameraMain.updateProjectionMatrix();

    const aspect = w / h;
    const size = 5;
    state.cameraOrtho.left = -size * aspect;
    state.cameraOrtho.right = size * aspect;
    state.cameraOrtho.top = size;
    state.cameraOrtho.bottom = -size;
    state.cameraOrtho.updateProjectionMatrix();
  });
}

export function renderViewports(state) {
  const { renderer, cameraMain, cameraOrtho, scene, controls } = state;
  const w = window.innerWidth;
  const h = window.innerHeight;

  // update delta/time
  const now = performance.now();
  state.delta = (now - (state.lastTime || now)) / 1000;
  state.lastTime = now;

  // update controls
  controls.update();

  renderer.clear();
  renderer.setScissorTest(true);

  // left viewport - perspective (70%)
  const wLeft = Math.floor(w * 0.7);
  renderer.setViewport(0, 0, wLeft, h);
  renderer.setScissor(0, 0, wLeft, h);
  renderer.render(scene, cameraMain);

  // right viewport - ortho (30%)
  const wRight = w - wLeft;
  renderer.setViewport(wLeft, 0, wRight, h);
  renderer.setScissor(wLeft, 0, wRight, h);
  renderer.render(scene, cameraOrtho);

  renderer.setScissorTest(false);

  // update matrices overlay
  const matDiv = document.getElementById("matrices");
  if (matDiv) {
    const M = scene.children.length && scene.children[0] ? scene.children[0].matrixWorld : null;
    const view = cameraMain.matrixWorldInverse;
    const proj = cameraMain.projectionMatrix;
    const mtext = M ? matrixToText(M) : "M: -\n";
    matDiv.textContent = `${mtext}\nV:\n${formatMatrix(view)}\nP:\n${formatMatrix(proj)}`;
  }
}

function matrixToText(m) {
  return `M:\n${formatMatrix(m)}`;
}
function formatMatrix(m) {
  const e = m.elements;
  return `${num(e[0])} ${num(e[4])} ${num(e[8])} ${num(e[12])}\n${num(e[1])} ${num(e[5])} ${num(e[9])} ${num(e[13])}\n${num(e[2])} ${num(e[6])} ${num(e[10])} ${num(e[14])}\n${num(e[3])} ${num(e[7])} ${num(e[11])} ${num(e[15])}`;
}
function num(v) { return (v).toFixed(3); }
