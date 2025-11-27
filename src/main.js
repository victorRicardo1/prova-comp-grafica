import { initScene } from "./scene.js";
import { initViewports, renderViewports } from "./viewports.js";
import { createSurfaces } from "./surfaces.js";
import { initCurves } from "./curves.js";
import { initExtrusion } from "./extrusion.js";
import { animateObjectOnCurve } from "./animation.js";
import { makeHUDInteractions } from "./ui.js";
import { initFPS, updateFPS } from "./utils/fps.js";
import { initOptim } from "./optim.js";

let state = {};

function init() {
  const canvas = document.getElementById("viewport");
  state = initScene(canvas);

  initViewports(state);
  createSurfaces(state);
  initCurves(state);
  initExtrusion(state);
  makeHUDInteractions(state);
  initOptim(state);
  initFPS();

  function loop() {
    if (state.updateCurvePerFrame) state.updateCurvePerFrame();
    animateObjectOnCurve(state); 
    renderViewports(state);
    updateFPS();
    requestAnimationFrame(loop);
  }
  loop();
}

init();

export { state };
