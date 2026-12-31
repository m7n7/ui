import { deepStrictEqual, strictEqual } from "node:assert"
import { describe, test } from "node:test"
import { fireEvent, render, screen } from "@testing-library/react"

import { useDragGesture } from "./drag-gesture.js"
import type { DragDelta } from "./drag-gesture.js"

// jsdom has no pointer capture
HTMLElement.prototype.setPointerCapture = () => undefined

/** Render an element to drag on, and keep what the hook reports */
const renderDragArea = ({ button = 0, canDrag = true } = {}) => {
  const starts: number[] = []
  const moves: DragDelta[] = []
  const ends: DragDelta[] = []
  const clicks: string[] = []

  const DragArea = () => {
    const [isDragging, ref] = useDragGesture({
      button,
      shouldHandle: () => canDrag,
      onStart: event => {
        starts.push(event.clientX)
      },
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
        }}
        onAuxClick={() => {
          clicks.push("auxclick")
        }}>
        {isDragging ? "dragging" : "idle"}
      </button>
    )
  }

  render(<DragArea />)

  return { area: screen.getByRole("button"), starts, moves, ends, clicks }
}

const press = (element: Element, { x = 0, y = 0, button = 0 } = {}) => {
  fireEvent.pointerDown(element, {
    button,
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

void describe("src/hooks/drag-gesture/drag-gesture :: useDragGesture :: valid", () => {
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

  void test("given [a middle-button drag] should [swallow the auxclick its release fires]", () => {
    const { area, clicks } = renderDragArea({ button: 1 })

    press(area, { button: 1 })
    move(area, { x: 20 })
    release(area, { x: 20 })
    fireEvent(area, new MouseEvent("auxclick", { bubbles: true, button: 1 }))

    deepStrictEqual(clicks, [])
  })

  void test("given [a drag] should [call onStart once, when the pointer passes threshold]", () => {
    const { area, starts } = renderDragArea()

    press(area)
    move(area, { x: 2 })
    deepStrictEqual(starts, [])

    move(area, { x: 10 })
    move(area, { x: 20 })
    deepStrictEqual(starts, [10])
  })
})

void describe("src/hooks/drag-gesture/drag-gesture :: useDragGesture :: edge", () => {
  void test("given [a press shouldHandle refuses] should [stay a click]", () => {
    const { area, starts, moves, ends, clicks } = renderDragArea({
      canDrag: false,
    })

    press(area)
    move(area, { x: 60 })
    release(area, { x: 60 })
    fireEvent.click(area)

    deepStrictEqual([starts, moves, ends], [[], [], []])
    deepStrictEqual(clicks, ["click"])
  })

  void test("given [a pointer that leaves the element before its first move] should [still drag]", () => {
    const { area, moves, ends } = renderDragArea()

    press(area)
    move(document.body, { x: 60, y: 20 })
    release(document.body, { x: 60, y: 20 })

    deepStrictEqual(moves, [{ dx: 60, dy: 20 }])
    deepStrictEqual(ends, [{ dx: 60, dy: 20 }])
  })
})
