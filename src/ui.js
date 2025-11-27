import * as THREE from "three";

export function makeHUDInteractions(state) {
  // wire up HUD buttons
  const btnTorus = document.getElementById("btn-torus");
  const btnLathe = document.getElementById("btn-lathe");
  const btnExtrude = document.getElementById("btn-extrude");
  const btnBezier = document.getElementById("btn-bezier");
  const btnSpline = document.getElementById("btn-spline");
  const btnShading = document.getElementById("btn-shading");
  const btnTexture = document.getElementById("btn-texture");
  const btnWire = document.getElementById("btn-wire");
  const btnCull = document.getElementById("btn-cull");
  const btnOpt = document.getElementById("btn-opt");

  const fpsEl = document.getElementById("fps");
  const activeEl = document.getElementById("activeSurface");

  // basic keyboard shortcuts as well
  window.addEventListener("keydown", (e) => {
    const k = e.key.toLowerCase();
    if (k === "1") btnTorus.click();
    if (k === "2") btnLathe.click();
    if (k === "t") btnTexture.click();
    if (k === "f") btnShading.click();
    if (k === "w") btnWire.click();
    if (k === "c") btnCull.click();
    if (k === "o") btnOpt.click();
    if (k === "b") btnBezier.click();
    if (k === "s") btnSpline.click();
  });

  btnTorus.addEventListener("click", () => {
    state.currentSurface = "torus";
    updateVisible(state);
  });

  btnLathe.addEventListener("click", () => {
    state.currentSurface = "lathe";
    updateVisible(state);
  });

  btnExtrude.addEventListener("click", () => {
    const curve = state.curve;
    if (!curve) return;
    // remove old extruded mesh
    if (state.surfaces && state.surfaces.extruded) {
      state.scene.remove(state.surfaces.extruded);
      delete state.surfaces.extruded;
    }
    state.createExtrudedMesh(curve);
  });

  btnBezier.addEventListener("click", () => {
    if (state.curveEditor) state.curveEditor.setActive("bezier");
  });

  btnSpline.addEventListener("click", () => {
    if (state.curveEditor) state.curveEditor.setActive("spline");
  });

  btnShading.addEventListener("click", () => {
    state.shading = state.shading === "phong" ? "flat" : "phong";
    Object.values(state.surfaces).forEach(s => {
      s.material.flatShading = (state.shading === "flat");
      s.material.needsUpdate = true;
    });
  });

  btnTexture.addEventListener("click", () => {
    state.textureEnabled = !state.textureEnabled;
    applyTexture(state);
  });

  btnWire.addEventListener("click", () => {
    state.wireframe = !state.wireframe;
    Object.values(state.surfaces).forEach(s => s.material.wireframe = state.wireframe);
  });

  btnCull.addEventListener("click", () => {
    state.cullingEnabled = !state.cullingEnabled;
    // switches frontside/doubleside for clarity
    Object.values(state.surfaces).forEach(s => {
      s.material.side = state.cullingEnabled ? THREE.FrontSide : THREE.DoubleSide;
      s.material.needsUpdate = true;
    });
  });

  btnOpt.addEventListener("click", () => {
    state.frustumCullingEnabled = !state.frustumCullingEnabled;
    console.log("Frustum culling:", state.frustumCullingEnabled);
  });

  function updateVisible(state) {
    if (!state.surfaces) return;
    Object.entries(state.surfaces).forEach(([name, mesh]) => {
      mesh.visible = (name === state.currentSurface) || (name === "extruded");
    });
    activeEl.textContent = state.currentSurface;
  }

  function applyTexture(state) {
    // procedural fallback: simple canvas texture
    if (!state._procTexture && state.textureEnabled) {
      const c = document.createElement("canvas");
      c.width = c.height = 512;
      const ctx = c.getContext("2d");
      ctx.fillStyle = "#071017"; ctx.fillRect(0,0,512,512);
      ctx.strokeStyle = "rgba(0,255,200,0.05)";
      for (let i=0;i<50;i++){ ctx.beginPath(); ctx.moveTo(i*10,0); ctx.lineTo(i*10,512); ctx.stroke(); }
      state._procTexture = new THREE.CanvasTexture(c);
      state._procTexture.wrapS = state._procTexture.wrapT = THREE.RepeatWrapping;
      state._procTexture.repeat.set(2,2);
    }

    Object.values(state.surfaces).forEach(s => {
      if (state.textureEnabled) {
        s.material.map = state._procTexture || s.material._originalMap || null;
      } else {
        s.material.map = s.material._originalMap || null;
      }
      s.material.needsUpdate = true;
    });
  }

  // initial
  if (!state.surfaces) state.surfaces = {};
  updateVisible(state);
}
