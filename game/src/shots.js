// CrashLab — the screenshot stagings behind ?shot=<name>&seed=1. Each one
// builds its scene, advances the physics a fixed number of fixed steps,
// and reports the toolbar state to draw (the build shot also names a
// placement ghost). Deterministic: the same seed gives the same frame.

export const SHOTS = {
  // Timings tuned against the built game (the spec allows retuning the
  // step counts when a frame misses its moment): the wrecking ball first
  // reaches the tower at ~1.4 s, the car is mid-deck at ~2.4 s, and the
  // domino wave is mid-fall at ~3.0 s.
  cover:  { scene: 'tower', seconds: 1.5 },
  bridge: { scene: 'bridge', seconds: 2.4 },
  build:  {
    scene: 'tower',
    seconds: 0.3,
    tool: 'plank',
    ghost: { x: 668, y: 330, w: 200, h: 16, angle: -0.62 },
  },
  domino: { scene: 'domino', seconds: 3.0 },
};
