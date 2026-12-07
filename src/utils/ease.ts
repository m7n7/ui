import { clamp } from "./step.js"

/**
 * Find how far an ease is at a time, from 0 to 1, eased out: fast at first,
 * slow at the end. A time before the start gives 0, and one after the end 1.
 *
 * @example
 * toEasedProgress({ startedAt: 0, duration: 200 }, 100)
 * // => 0.875
 */
const toEasedProgress = (
  { startedAt, duration }: { startedAt: number; duration: number },
  now: number
): number => {
  if (duration <= 0) return 1

  const progress = clamp((now - startedAt) / duration, { min: 0, max: 1 })

  return 1 - (1 - progress) ** 3
}

export { toEasedProgress }
