import * as THREE from "three";

function makeProfileShape() {
  const s = new THREE.Shape();
  s.absellipse(0, 0, 0.35, 0.2, 0, Math.PI * 2, false, 0);
  return s;
}

export function initExtrusion(state) {
  state.createExtrudedMesh = function (curve) {
    if (!curve) return null;
    const shape = makeProfileShape();
    const settings = { steps: 200, bevelEnabled: false, extrudePath: curve };
    const geom = new THREE.ExtrudeGeometry(shape, settings);
    geom.computeVertexNormals();
    const mat = new THREE.MeshPhongMaterial({ color: 0x00cccc, shininess: 80, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(geom, mat);
    mesh.name = "extruded";
    state.scene.add(mesh);
    state.surfaces = state.surfaces || {};
    state.surfaces.extruded = mesh;
    return mesh;
  };
}
