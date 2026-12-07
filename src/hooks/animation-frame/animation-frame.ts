import { useEffect } from "react"

/**
 * Called on each frame, with the frame's time: the milliseconds since the page
 * opened, as `requestAnimationFrame` passes it, not since 1970 as `Date.now()`
 * returns
 */
type FrameCallback = (now: number) => void

type UseAnimationFrameProps = {
  /** Whether the frames run. They stop as soon as it turns `false` */
  isActive: boolean
}

/**
 * Call a function on each frame of the browser, with the frame's time in
 * milliseconds, while `isActive` is true. The hook holds no state: the caller
 * keeps what moves, eg. in a reducer, and the frame's time drives it.
 *
 * A new `onFrame` restarts the frames on the next one. Pass a function that
 * keeps its identity, eg. one built on `dispatch`.
 *
 * @example
 * const [state, dispatch] = useReducer(reduceFade, { opacity: 0, ease: undefined })
 * const tick = useCallback((now: number) => {
 *   dispatch({ type: "tick", now })
 * }, [])
 *
 * useAnimationFrame(tick, { isActive: state.ease !== undefined })
 */
const useAnimationFrame = (
  onFrame: FrameCallback,
  { isActive }: UseAnimationFrameProps
): void => {
  useEffect(() => {
    if (!isActive) return

    let frame = requestAnimationFrame(function step(now) {
      onFrame(now)
      frame = requestAnimationFrame(step)
    })

    return () => {
      cancelAnimationFrame(frame)
    }
  }, [onFrame, isActive])
}

export { useAnimationFrame }
export type { FrameCallback, UseAnimationFrameProps }
