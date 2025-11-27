import * as THREE from "three";

function makeHandle(pos, color = 0xffcc33) {
  const g = new THREE.SphereGeometry(0.08, 20, 12);
  const m = new THREE.Mesh(g, new THREE.MeshPhongMaterial({ color }));
  m.position.copy(pos);
  m.userData.handle = true;
  return m;
}

function makeLineFromCurve(curve, color = 0xffff00) {
  const pts = curve.getPoints(200);
  const geom = new THREE.BufferGeometry().setFromPoints(pts);
  const mat = new THREE.LineBasicMaterial({ color, depthTest: true });
  return new THREE.Line(geom, mat);
}

export function initCurves(state) {
  const scene = state.scene;
  const camera = state.cameraMain;
  const dom = state.renderer.domElement;

  const basePositions = [
    new THREE.Vector3(-3, 0.5, 0),
    new THREE.Vector3(-1, 1.5, 1),
    new THREE.Vector3(1, 1.0, -1),
    new THREE.Vector3(2, 0.5, 0)
  ];

  const handles = basePositions.map(p => makeHandle(p));
  handles.forEach(h => scene.add(h));

  let bezier = null;
  if (handles.length >= 4) {
    bezier = new THREE.CubicBezierCurve3(handles[0].position, handles[1].position, handles[2].position, handles[3].position);
  }
  let spline = new THREE.CatmullRomCurve3(handles.map(h => h.position.clone()), true);

  let bezierLine = bezier ? makeLineFromCurve(bezier, 0xffdd00) : null;
  let splineLine = makeLineFromCurve(spline, 0xffff00);

  if (bezierLine) scene.add(bezierLine);
  scene.add(splineLine);

  const follower = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 16),
    new THREE.MeshPhongMaterial({ color: 0xff00ff, shininess: 40 }));
  scene.add(follower);

  state.curveEditor = {
    handles,
    bezier, spline, bezierLine, splineLine,
    activeType: "spline",
    selectedHandle: null,
    mouseDown: false,
    follower
  };

  const ray = new THREE.Raycaster();
  const pointer = new THREE.Vector2();

  function getPointer(e) {
    const rect = dom.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  }

  dom.addEventListener("pointerdown", (e) => {
    getPointer(e);
    ray.setFromCamera(pointer, camera);
    const ints = ray.intersectObjects(state.curveEditor.handles);
    if (ints.length) {
      state.curveEditor.selectedHandle = ints[0].object;
      state.curveEditor.mouseDown = true;
    }
  });

  window.addEventListener("pointermove", (e) => {
    getPointer(e);
    if (state.curveEditor.mouseDown && state.curveEditor.selectedHandle) {
      ray.setFromCamera(pointer, camera);
      const sel = state.curveEditor.selectedHandle;
      const dist = sel.position.distanceTo(camera.position);
      const pt = ray.ray.origin.clone().add(ray.ray.direction.clone().multiplyScalar(dist));
      sel.position.copy(pt);
      recomputeCurves();
      updateLines();
    }
  });

  window.addEventListener("pointerup", () => {
    state.curveEditor.mouseDown = false;
    state.curveEditor.selectedHandle = null;
  });

  function recomputeCurves() {
    const hs = state.curveEditor.handles;
    state.curveEditor.spline = new THREE.CatmullRomCurve3(hs.map(h => h.position.clone()), true);
    if (hs.length >= 4)
      state.curveEditor.bezier = new THREE.CubicBezierCurve3(hs[0].position.clone(), hs[1].position.clone(), hs[2].position.clone(), hs[3].position.clone());
  }

  function updateLines() {
    if (state.curveEditor.splineLine) {
      scene.remove(state.curveEditor.splineLine);
      state.curveEditor.splineLine.geometry.dispose();
      state.curveEditor.splineLine.material.dispose();
    }
    state.curveEditor.splineLine = makeLineFromCurve(state.curveEditor.spline, 0xffff00);
    scene.add(state.curveEditor.splineLine);

    if (state.curveEditor.bezier) {
      if (state.curveEditor.bezierLine) {
        scene.remove(state.curveEditor.bezierLine);
        state.curveEditor.bezierLine.geometry.dispose();
        state.curveEditor.bezierLine.material.dispose();
      }
      state.curveEditor.bezierLine = makeLineFromCurve(state.curveEditor.bezier, 0xffdd00);
      scene.add(state.curveEditor.bezierLine);
    }
  }

  // update per-frame (hook for main loop)
  state.updateCurvePerFrame = function () {
    const active = (state.curveEditor.activeType === "bezier") ? state.curveEditor.bezier : state.curveEditor.spline;
    if (active) {
      state.curve = active;
      // move follower smoothly
      const t = (performance.now() * 0.0001) % 1;
      const p = active.getPointAt(t);
      state.curveEditor.follower.position.copy(p);
    }
  };

  // external API small
  state.curveEditor.setActive = function (type) {
    state.curveEditor.activeType = type;
    if (type === "bezier") {
      if (state.curveEditor.bezierLine) {
        state.curveEditor.splineLine.visible = false;
        state.curveEditor.bezierLine.visible = true;
      }
    } else {
      if (state.curveEditor.splineLine) {
        state.curveEditor.splineLine.visible = true;
        if (state.curveEditor.bezierLine) state.curveEditor.bezierLine.visible = false;
      }
    }
  };

  // default set
  state.curve = state.curveEditor.spline;
}
