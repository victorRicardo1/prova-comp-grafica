import * as THREE from "three";

export function initOptim(state) {
  // simple frustum culling demonstration: add many instances and cull by boundingSphere
  state._optim = state._optim || { heavyGroup: null, enabled: false };

  // create a heavy group only once
  if (!state._optim.heavyGroup) {
    const grp = new THREE.Group();
    const geo = new THREE.BoxGeometry(0.4,0.4,0.4);
    const mat = new THREE.MeshStandardMaterial({ color: 0x4444ff });
    for (let i=0;i<500;i++) {
      const m = new THREE.Mesh(geo, mat);
      m.position.set((Math.random()-0.5)*40, (Math.random()-0.5)*8, (Math.random()-0.5)*40);
      grp.add(m);
    }
    state.scene.add(grp);
    state._optim.heavyGroup = grp;
  }

  // per-frame culling toggle handled in render loop by checking state.frustumCullingEnabled
  // helper function
  state._optim.applyFrustumCulling = function(camera) {
    if (!state._optim.heavyGroup) return;
    const frustum = new THREE.Frustum();
    const projScreenMatrix = new THREE.Matrix4();
    projScreenMatrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    frustum.setFromProjectionMatrix(projScreenMatrix);

    state._optim.heavyGroup.children.forEach(child => {
      child.visible = frustum.intersectsObject(child);
    });
  };
}
