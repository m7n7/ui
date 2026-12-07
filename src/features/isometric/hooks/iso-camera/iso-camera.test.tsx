import { strictEqual } from "node:assert"
import { afterEach, describe, test } from "node:test"
import { act, cleanup, renderHook } from "@testing-library/react"

import { useIsoCamera } from "./iso-camera.js"

// node:test does not define a global afterEach, so Testing Library cannot
// clean up after each test on its own
afterEach(cleanup)

const BLOCKS = [
  { x: 0, y: 0 },
  { x: 2, y: 0 },
]

void describe("isometric/hooks/iso-camera :: useIsoCamera :: valid", () => {
  void test("given [no props] should [start at home, at rest]", () => {
    const { result } = renderHook(() => useIsoCamera(BLOCKS))
    const [view] = result.current

    strictEqual(view.camera.x, 1)
    strictEqual(view.camera.zoom, 1)
    strictEqual(view.isEasing, false)
    strictEqual(view.isDragging, false)
  })

  void test("given [a zoom step, then a move at once] should [zoom by the step, and keep the actions]", () => {
    const { result } = renderHook(() => useIsoCamera(BLOCKS, { zoomStep: 0.5 }))
    const [, actions] = result.current

    act(() => {
      actions.zoomBy(1)
    })

    strictEqual(result.current[0].camera.zoom, 1.5)
    strictEqual(result.current[1], actions)
  })

  void test("given [an ease] should [report it until the camera reaches its target]", () => {
    const { result } = renderHook(() => useIsoCamera(BLOCKS))

    act(() => {
      result.current[1].easeTo({ zoom: 2 })
    })

    strictEqual(result.current[0].isEasing, true)
  })
})
