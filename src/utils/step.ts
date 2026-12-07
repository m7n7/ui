/**
 * Clamp a value to a range.
 *
 * @example
 * clamp(2.4, { min: 0.5, max: 2 }) // => 2
 */
const clamp = (value: number, { min, max }: { min: number; max: number }) =>
  Math.min(max, Math.max(min, value))

/**
 * Round a value to the nearest multiple of a step, to 6 decimals, so a step
 * of 0.1 does not drift.
 *
 * @example
 * toNearestStep(0.29, 0.1) // => 0.3, not 0.30000000000000004
 */
const toNearestStep = (value: number, step: number): number =>
  Math.round(Math.round(value / step) * step * 1e6) / 1e6

/**
 * Check that a value sits on a multiple of a step.
 *
 * @example
 * isOnStep(90, 45) // => true
 */
const isOnStep = (value: number, step: number): boolean =>
  Math.abs(value - toNearestStep(value, step)) < 1e-6

/**
 * Find the step a value snaps to: the nearest multiple of `step`, when the
 * value lies within `pull` of it and not on it.
 *
 * @example
 * findSnapTarget(43, { step: 45, pull: 5 }) // => 45
 * findSnapTarget(30, { step: 45, pull: 5 }) // => undefined
 */
const findSnapTarget = (
  value: number,
  { step, pull }: { step: number; pull: number }
): number | undefined => {
  const target = toNearestStep(value, step)
  const distance = Math.abs(value - target)

  return distance > 1e-6 && distance <= pull ? target : undefined
}

/**
 * Bring an angle into 0 to 360 degrees.
 *
 * @example
 * normalizeAngle(-45) // => 315
 */
const normalizeAngle = (angle: number): number => ((angle % 360) + 360) % 360

/**
 * Find the turn from one angle to another the short way, from -180 to 180
 * degrees.
 *
 * @example
 * toAngleDelta(350, 10) // => 20
 */
const toAngleDelta = (from: number, to: number): number =>
  ((((to - from) % 360) + 540) % 360) - 180

/**
 * Find the value a share of the way from one value to another.
 *
 * @example
 * lerp(1, 2, 0.25) // => 1.25
 */
const lerp = (from: number, to: number, progress: number): number =>
  from + (to - from) * progress

/**
 * Find the angle a share of the way from one angle to another, turning the
 * short way.
 *
 * @example
 * lerpAngle(350, 10, 0.5) // => 0
 */
const lerpAngle = (from: number, to: number, progress: number): number =>
  normalizeAngle(from + toAngleDelta(from, to) * progress)

export {
  clamp,
  findSnapTarget,
  isOnStep,
  lerp,
  lerpAngle,
  normalizeAngle,
  toAngleDelta,
  toNearestStep,
}
