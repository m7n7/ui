import { deepStrictEqual, strictEqual } from "node:assert"
import { afterEach, describe, test } from "node:test"
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"

import { useWheelGesture } from "./wheel-gesture.js"
import type { UseWheelGestureProps } from "./wheel-gesture.js"

/** Render an element to wheel over, and show whether the gesture is active */
const renderWheelArea = (props: UseWheelGestureProps) => {
  const WheelArea = () => {
    const [isActive, ref] = useWheelGesture(props)

    return <div ref={ref}>{isActive ? "active" : "idle"}</div>
  }

  render(<WheelArea />)

  return screen.getByText(/active|idle/)
}

// node:test has no global afterEach for @testing-library to hook into
afterEach(cleanup)

void describe("hooks/wheel-gesture :: useWheelGesture :: valid", () => {
  void test("given [wheel distances that add up to a notch] should [call onNotch once, with the direction]", () => {
    const notches: number[] = []
    const area = renderWheelArea({
      onNotch: direction => {
        notches.push(direction)
      },
    })

    fireEvent.wheel(area, { deltaY: 60 })
    fireEvent.wheel(area, { deltaY: 60 })

    deepStrictEqual(notches, [1])
  })

  void test("given [an event shouldHandle refuses] should [leave it to scroll the page]", () => {
    const deltas: number[] = []
    const area = renderWheelArea({
      shouldHandle: event => event.shiftKey,
      onWheel: delta => {
        deltas.push(delta)
      },
    })

    const isNotCanceled = fireEvent.wheel(area, { deltaY: 60 })

    strictEqual(isNotCanceled, true)
    deepStrictEqual(deltas, [])
  })

  void test("given [a wheel event, then no more for endDelay] should [be active until it calls onEnd]", async () => {
    const ends: string[] = []
    const area = renderWheelArea({
      endDelay: 10,
      onEnd: () => {
        ends.push("end")
      },
    })

    fireEvent.wheel(area, { deltaY: 60 })

    strictEqual(area.textContent, "active")

    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 30))
    })

    strictEqual(area.textContent, "idle")
    deepStrictEqual(ends, ["end"])
  })
})
