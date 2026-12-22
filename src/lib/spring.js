/**
 * Damped spring (semi-implicit Euler). Unlike a plain lerp it carries velocity,
 * so motion overshoots slightly and settles — it feels physical, not robotic.
 *
 * damping / (2 * sqrt(stiffness)) < 1  →  under-damped (a little bounce).
 */
export function createSpring({ stiffness = 60, damping = 10, value = 0 } = {}) {
  let x = value
  let v = 0

  return {
    step(target, dt) {
      const h = Math.min(dt, 1 / 30) // clamp: a background tab must not explode the sim
      v += (stiffness * (target - x) - damping * v) * h
      x += v * h
      return x
    },
    isAtRest(target, epsilon = 0.0005) {
      return Math.abs(target - x) < epsilon && Math.abs(v) < epsilon
    },
    get value() {
      return x
    },
  }
}
