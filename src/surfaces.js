import * as THREE from "three";

export function createSurfaces(state) {
  const baseMaterial = new THREE.MeshPhongMaterial({
    color: 0x00ffff,
    shininess: 90,
    specular: 0x0099ff,
    flatShading: false,
    side: THREE.FrontSide,
  });

  // Torus
  const torus = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.45, 48, 96), baseMaterial.clone());
  torus.position.set(-2.5, 0, 0);
  torus.name = "torus";
  torus.material._originalMap = torus.material.map || null;
  state.scene.add(torus);

  // Lathe (revolution)
  const points = [];
  for (let i = 0; i < 50; i++) {
    const t = i / 49;
    const y = (t - 0.5) * 3;
    const r = 1.0 + Math.sin(t * Math.PI * 2) * 0.25;
    points.push(new THREE.Vector2(r, y));
  }
  const latheGeom = new THREE.LatheGeometry(points, 128);
  latheGeom.computeVertexNormals();
  const lathe = new THREE.Mesh(latheGeom, baseMaterial.clone());
  lathe.position.set(2.5, 0, 0);
  lathe.name = "lathe";
  // lathe interior visible by default (DoubleSide) to avoid "hole black" confusion
  lathe.material.side = THREE.DoubleSide;
  lathe.material._originalMap = lathe.material.map || null;
  state.scene.add(lathe);

  // store
  state.surfaces = { torus, lathe };

  // initial visibility
  Object.values(state.surfaces).forEach(m => m.visible = false);
  const start = state.currentSurface || "torus";
  if (state.surfaces[start]) state.surfaces[start].visible = true;
}
