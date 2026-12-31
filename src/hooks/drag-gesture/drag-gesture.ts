import { useEffect, useEffectEvent, useState } from "react"
import type { RefCallback } from "react"

type DragDelta = {
  /** Pixels right of where the drag started */
  dx: number
  /** Pixels below where the drag started */
  dy: number
}

type UseDragGestureProps = {
  /**
   * The mouse button that drags, as `PointerEvent.button` numbers it: 0 the
   * main, 1 the middle, 2 the secondary
   *
   * @default 0
   */
  button?: number
  /**
   * Pixels the pointer moves before the drag starts. A shorter move stays a
   * click
   *
   * @default 4
   */
  threshold?: number
  /**
   * Predicate function deciding if a press on the element may drag it, eg. not
   * one on a text field inside it
   *
   * @default true for every press
   */
  shouldHandle?: (event: PointerEvent) => boolean
  /** Called once, when the pointer passes `threshold` */
  onStart?: (event: PointerEvent) => void
  /**
   * Called on each move after the start, with the distance from where the
   * pointer went down
   */
  onMove: (delta: DragDelta, event: PointerEvent) => void
  /** Called when the button goes up, or the browser cancels the pointer */
  onEnd?: (delta: DragDelta, event: PointerEvent) => void
}

type UseDragGestureResult = readonly [
  /** Whether a drag runs: from its start, past `threshold`, to its end */
  isDragging: boolean,
  /** Pass it to the element to drag on. It listens whenever the element mounts */
  ref: RefCallback<HTMLElement>,
]

/**
 * Track a drag with one mouse button on an element. A press that moves less
 * than `threshold` stays a click. After a drag, the element swallows the
 * click the release fires.
 *
 * A drag with the middle button does not start the browser's autoscroll.
 *
 * @example
 * const [isDragging, ref] = useDragGesture({
 *   onMove: ({ dx }) => setAngle(startAngle + dx / 2),
 * })
 * <div ref={ref} />
 *
 * @see {@link useWheelGesture} to track the wheel
 * @see {@link useMergedRef} to give its ref to an element another hook needs too
 */
const useDragGesture = ({
  button = 0,
  threshold = 4,
  shouldHandle,
  onStart,
  onMove,
  onEnd,
}: UseDragGestureProps): UseDragGestureResult => {
  const [element, setElement] = useState<HTMLElement | null>(null)
  const [isDragging, setIsDragging] = useState(false)

  const isHandled = useEffectEvent(
    (event: PointerEvent) => shouldHandle?.(event) ?? true
  )
  const handleStart = useEffectEvent((event: PointerEvent) => {
    setIsDragging(true)
    onStart?.(event)
  })
  const handleMove = useEffectEvent((delta: DragDelta, event: PointerEvent) => {
    onMove(delta, event)
  })
  const handleEnd = useEffectEvent((delta: DragDelta, event: PointerEvent) => {
    setIsDragging(false)
    onEnd?.(delta, event)
  })

  useEffect(() => {
    if (element === null) return

    const { ownerDocument } = element
    let start: { x: number; y: number; pointerId: number } | undefined
    let hasStarted = false
    let stopListening: (() => void) | undefined

    const toDelta = (event: PointerEvent): DragDelta => ({
      dx: event.clientX - (start?.x ?? event.clientX),
      dy: event.clientY - (start?.y ?? event.clientY),
    })

    const swallowClick = (event: MouseEvent) => {
      event.stopPropagation()
      event.preventDefault()
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (start?.pointerId !== event.pointerId) return

      const delta = toDelta(event)

      if (!hasStarted && Math.hypot(delta.dx, delta.dy) >= threshold) {
        hasStarted = true
        element.setPointerCapture(event.pointerId)
        handleStart(event)
      }

      if (hasStarted) {
        handleMove(delta, event)
      }
    }

    const handlePointerEnd = (event: PointerEvent) => {
      if (start?.pointerId !== event.pointerId) return

      if (hasStarted) {
        handleEnd(toDelta(event), event)
        // The release fires a click right after, unless it lands elsewhere:
        // `click` for the main button, `auxclick` for the others
        const clickType = button === 0 ? "click" : "auxclick"
        element.addEventListener(clickType, swallowClick, {
          capture: true,
          once: true,
        })
        setTimeout(() => {
          element.removeEventListener(clickType, swallowClick, {
            capture: true,
          })
        })
      }

      start = undefined
      hasStarted = false
      stopListening?.()
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (event.button !== button || !isHandled(event)) return

      start = { x: event.clientX, y: event.clientY, pointerId: event.pointerId }
      hasStarted = false

      // A fast pointer leaves a small element before its first move, so the
      // moves of a press come from the document. A capture on the press would do
      // it too, but it takes the click from the element's children
      stopListening?.()
      ownerDocument.addEventListener("pointermove", handlePointerMove, true)
      ownerDocument.addEventListener("pointerup", handlePointerEnd, true)
      ownerDocument.addEventListener("pointercancel", handlePointerEnd, true)
      stopListening = () => {
        ownerDocument.removeEventListener(
          "pointermove",
          handlePointerMove,
          true
        )
        ownerDocument.removeEventListener("pointerup", handlePointerEnd, true)
        ownerDocument.removeEventListener(
          "pointercancel",
          handlePointerEnd,
          true
        )
      }
    }

    // The middle button's default starts the browser's autoscroll
    const handleMouseDown = (event: MouseEvent) => {
      if (event.button === button && button === 1) {
        event.preventDefault()
      }
    }

    element.addEventListener("pointerdown", handlePointerDown)
    element.addEventListener("mousedown", handleMouseDown)

    return () => {
      element.removeEventListener("pointerdown", handlePointerDown)
      stopListening?.()
      element.removeEventListener("mousedown", handleMouseDown)
    }
  }, [element, button, threshold])

  return [isDragging, setElement] as const
}

export { useDragGesture }
export type { DragDelta, UseDragGestureProps, UseDragGestureResult }
