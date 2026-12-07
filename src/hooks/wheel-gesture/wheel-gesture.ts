import { useEffect, useEffectEvent, useState } from "react"
import type { RefCallback } from "react"

/** The pixels of a line, in Firefox's line mode */
const LINE_HEIGHT = 16

type UseWheelGestureProps = {
  /**
   * Predicate function deciding if the element should capture the wheel event.
   * An event it does not, scrolls the page as usual.
   *
   * @default true for every event
   */
  shouldHandle?: (event: WheelEvent) => boolean
  /**
   * Called on each wheel event the element takes, with its distance in
   * pixels. Positive scrolls down
   */
  onWheel?: (delta: number, event: WheelEvent) => void
  /**
   * Called each time the wheel's distance adds up to `notch` pixels, with 1
   * for down and -1 for up. A mouse wheel's notch is about 100 pixels, and a
   * trackpad sends many small distances
   */
  onNotch?: (direction: 1 | -1, event: WheelEvent) => void
  /**
   * The distance of one notch, in pixels
   *
   * @default 100
   */
  notch?: number
  /**
   * Called once the wheel stops for `endDelay`
   */
  onEnd?: () => void
  /**
   * Milliseconds without a wheel event before the gesture ends
   *
   * @default 150
   */
  endDelay?: number
}

type UseWheelGestureResult = readonly [
  /** Whether a gesture runs: from its first wheel event to its `onEnd` */
  isActive: boolean,
  /** Pass it to the element to track the wheel over. It listens whenever the element mounts */
  ref: RefCallback<HTMLElement>,
]

/**
 * Track the wheel over an element as one gesture, and keep the page from
 * scrolling under it. Each event's distance comes in pixels, whatever the
 * browser's mode, and Shift's sideways scroll counts as vertical.
 *
 * @example
 * const [isActive, ref] = useWheelGesture({
 *   shouldHandle: event => event.shiftKey,
 *   onNotch: direction => setZoom(zoom - direction * 0.25),
 * })
 * <div ref={ref} />
 *
 * @see {@link useDragGesture} to track a drag
 * @see {@link useMergedRef} to give its ref to an element another hook needs too
 */
const useWheelGesture = ({
  shouldHandle,
  onWheel,
  onNotch,
  notch = 100,
  onEnd,
  endDelay = 150,
}: UseWheelGestureProps): UseWheelGestureResult => {
  const [element, setElement] = useState<HTMLElement | null>(null)
  const [isActive, setIsActive] = useState(false)

  const isHandled = useEffectEvent(
    (event: WheelEvent) => shouldHandle?.(event) ?? true
  )
  const handleWheelEvent = useEffectEvent(
    (delta: number, event: WheelEvent) => {
      setIsActive(true)
      onWheel?.(delta, event)
    }
  )
  const handleNotch = useEffectEvent((direction: 1 | -1, event: WheelEvent) => {
    onNotch?.(direction, event)
  })
  const handleEnd = useEffectEvent(() => {
    setIsActive(false)
    onEnd?.()
  })

  // React adds wheel listeners as passive, and a passive one cannot stop the
  // page from scrolling
  useEffect(() => {
    if (element === null) return

    let endTimer: ReturnType<typeof setTimeout> | undefined
    let distance = 0

    const handleWheel = (event: WheelEvent) => {
      if (!isHandled(event)) return

      event.preventDefault()

      const unit =
        event.deltaMode === WheelEvent.DOM_DELTA_LINE
          ? LINE_HEIGHT
          : event.deltaMode === WheelEvent.DOM_DELTA_PAGE
            ? element.clientHeight
            : 1
      // Some browsers turn the wheel sideways while Shift is down
      const delta = (event.deltaY === 0 ? event.deltaX : event.deltaY) * unit

      handleWheelEvent(delta, event)

      distance += delta
      while (Math.abs(distance) >= notch) {
        const direction = distance > 0 ? 1 : -1
        distance -= direction * notch
        handleNotch(direction, event)
      }

      clearTimeout(endTimer)
      endTimer = setTimeout(() => {
        distance = 0
        handleEnd()
      }, endDelay)
    }

    element.addEventListener("wheel", handleWheel, { passive: false })

    return () => {
      element.removeEventListener("wheel", handleWheel)
      clearTimeout(endTimer)
    }
  }, [element, notch, endDelay])

  return [isActive, setElement] as const
}

export { useWheelGesture }
export type { UseWheelGestureProps, UseWheelGestureResult }
