export function animateObjectOnCurve(state) {
  if (!state.curve || !state.objects) return;

  if (!state._anim) state._anim = { t: 0, speed: 0.12 };

  // delta-time based
  const dt = state.delta || 0.016;
  state._anim.t += dt * (state._anim.speed * 0.1);
  if (state._anim.t > 1) state._anim.t -= 1;

  const pos = state.curve.getPointAt(state._anim.t % 1);
  if (state.objects.curveFollower) {
    state.objects.curveFollower.position.copy(pos);
  } else {
    // fallback sphere
    state.objects.curveFollower = state.scene.getObjectByName("curveFollower");
  }
}
