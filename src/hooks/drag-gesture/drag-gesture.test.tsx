import { deepStrictEqual, strictEqual } from "node:assert"
import { afterEach, describe, test } from "node:test"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"

import { useDragGesture } from "./drag-gesture.js"
import type { DragDelta } from "./drag-gesture.js"

// jsdom has no pointer capture
HTMLElement.prototype.setPointerCapture = () => undefined

/** Render an element to drag on, and keep what the hook reports */
const renderDragArea = () => {
  const moves: DragDelta[] = []
  const ends: DragDelta[] = []
  const clicks: string[] = []

  const DragArea = () => {
    const [isDragging, ref] = useDragGesture({
      onMove: delta => {
        moves.push(delta)
      },
      onEnd: delta => {
        ends.push(delta)
      },
    })

    return (
      <button
        ref={ref}
        type="button"
        onClick={() => {
          clicks.push("click")
        }}>
        {isDragging ? "dragging" : "idle"}
      </button>
    )
  }

  render(<DragArea />)

  return { area: screen.getByRole("button"), moves, ends, clicks }
}

const press = (element: Element, { x = 0, y = 0 } = {}) => {
  fireEvent.pointerDown(element, {
    button: 0,
    pointerId: 1,
    clientX: x,
    clientY: y,
  })
}

const move = (element: Element, { x = 0, y = 0 } = {}) => {
  fireEvent.pointerMove(element, { pointerId: 1, clientX: x, clientY: y })
}

const release = (element: Element, { x = 0, y = 0 } = {}) => {
  fireEvent.pointerUp(element, { pointerId: 1, clientX: x, clientY: y })
}

// node:test has no global afterEach for @testing-library to hook into
afterEach(cleanup)

void describe("hooks/drag-gesture :: useDragGesture :: valid", () => {
  void test("given [a press that moves past threshold] should [report the distance while dragging]", () => {
    const { area, moves, ends } = renderDragArea()

    press(area)
    move(area, { x: 10, y: 5 })

    deepStrictEqual(moves, [{ dx: 10, dy: 5 }])
    strictEqual(area.textContent, "dragging")

    release(area, { x: 12, y: 6 })

    deepStrictEqual(ends, [{ dx: 12, dy: 6 }])
    strictEqual(area.textContent, "idle")
  })

  void test("given [a press that moves less than threshold] should [stay a click]", () => {
    const { area, moves, clicks } = renderDragArea()

    press(area)
    move(area, { x: 2, y: 1 })
    release(area, { x: 2, y: 1 })
    fireEvent.click(area)

    deepStrictEqual(moves, [])
    deepStrictEqual(clicks, ["click"])
  })

  void test("given [a drag] should [swallow the click its release fires]", () => {
    const { area, clicks } = renderDragArea()

    press(area)
    move(area, { x: 20 })
    release(area, { x: 20 })
    fireEvent.click(area)

    deepStrictEqual(clicks, [])
  })
})
