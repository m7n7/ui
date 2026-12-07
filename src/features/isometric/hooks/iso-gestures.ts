import type { RefCallback } from "react"

import type { IsoCameraActions } from "./iso-camera/iso-camera.js"
import { useDragGesture } from "../../../hooks/drag-gesture/drag-gesture.js"
import { useMergedRef } from "../../../hooks/merged-ref/merged-ref.js"
import { useWheelGesture } from "../../../hooks/wheel-gesture/wheel-gesture.js"

const DEGREES_PER_PIXEL = 0.5

/**
 * Wire the scene's gestures to the camera's moves. Shift and the wheel zoom,
 * one zoom step per notch. A drag turns the scene: to any angle, or by the
 * angle step with Shift. A middle-button drag moves the camera across the
 * plane. Each drag snaps when it ends. The wheel alone scrolls the page.
 *
 * Returns whether the wheel zooms, and the ref of the element the gestures
 * listen on.
 *
 * @example
 * const [isZooming, gesturesRef] = useIsoGestures(cameraActions)
 * <div ref={gesturesRef} />
 */
const useIsoGestures = (
  cameraActions: IsoCameraActions
): readonly [isZooming: boolean, ref: RefCallback<HTMLElement>] => {
  const { startDrag, turnBy, panBy, zoomBy, snap } = cameraActions

  const [isZooming, zoomRef] = useWheelGesture({
    shouldHandle: event => event.shiftKey,
    onNotch: direction => {
      // A notch down zooms out
      zoomBy(-direction)
    },
  })
  const [, turnRef] = useDragGesture({
    onStart: startDrag,
    onMove: ({ dx }, event) => {
      turnBy(dx * DEGREES_PER_PIXEL, { isStepped: event.shiftKey })
    },
    onEnd: snap,
  })
  const [, panRef] = useDragGesture({
    button: 1,
    onStart: startDrag,
    onMove: ({ dx, dy }) => {
      panBy(dx, dy)
    },
    onEnd: snap,
  })

  const ref = useMergedRef(zoomRef, turnRef, panRef)

  return [isZooming, ref] as const
}

export { useIsoGestures }
