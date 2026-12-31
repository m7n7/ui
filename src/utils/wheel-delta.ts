/** The distance of a wheel event, in the unit of its `deltaMode` */
type WheelDelta = { deltaX: number; deltaY: number }

/**
 * Turn the wheel sideways while Shift is down, as a page scrolls. Chromium does this
 * itself, and Firefox reports the vertical distance and leaves it to the page.
 *
 * @example
 * toWheelDelta({ deltaX: 0, deltaY: 100, shiftKey: true })
 * // => { deltaX: 100, deltaY: 0 }
 */
const toWheelDelta = ({
  deltaX,
  deltaY,
  shiftKey,
}: WheelDelta & { shiftKey: boolean }): WheelDelta =>
  shiftKey
    ? {
        deltaX: Math.abs(deltaX) > Math.abs(deltaY) ? deltaX : deltaY,
        deltaY: 0,
      }
    : { deltaX, deltaY }

export { toWheelDelta }
