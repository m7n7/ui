import { deepStrictEqual, strictEqual } from "node:assert"
import { describe, test } from "node:test"
import { act, renderHook } from "@testing-library/react"

import { useIsoCamera } from "./iso-camera.js"
import { toIsoCamera } from "./iso-camera.reducer.js"
import type { IsoCamera } from "../../types.js"

const BLOCKS = [
  { x: 0, y: 0 },
  { x: 2, y: 0 },
]
const HOME = toIsoCamera(BLOCKS)

/** Render the hook on the home camera, and keep each camera `onChange` gets */
const renderCamera = (props: { zoomStep?: number } = {}) => {
  const changes: IsoCamera[] = []
  const onChange = (camera: IsoCamera) => {
    changes.push(camera)
  }
  const hook = renderHook(
    ({ camera }) => useIsoCamera(BLOCKS, { camera, onChange, ...props }),
    { initialProps: { camera: HOME } }
  )

  return { ...hook, changes }
}

void describe("src/features/isometric/hooks/iso-camera/iso-camera :: useIsoCamera :: valid", () => {
  void test("given [the home camera] should [start at home, at rest]", () => {
    const { result } = renderCamera()
    const [view] = result.current

    strictEqual(view.camera.x, 1)
    strictEqual(view.camera.zoom, 1)
    strictEqual(view.isEasing, false)
    strictEqual(view.isDragging, false)
  })

  void test("given [a zoom step, then a move at once] should [zoom by the step, and keep the actions]", () => {
    const { result, changes } = renderCamera({ zoomStep: 0.5 })
    const [, actions] = result.current

    act(() => {
      actions.zoomBy(1)
    })

    strictEqual(changes[0]?.zoom, 1.5)
    strictEqual(result.current[1], actions)
  })

  void test("given [a new camera] should [report an ease until the camera reaches it]", () => {
    const { result, rerender } = renderCamera()

    rerender({ camera: { ...HOME, zoom: 2 } })

    strictEqual(result.current[0].isEasing, true)
    strictEqual(result.current[0].camera.zoom, 1)
  })

  void test("given [a drag] should [call onChange once, when it ends]", () => {
    const { result, changes } = renderCamera()

    act(() => {
      result.current[1].startDrag()
    })
    act(() => {
      result.current[1].turnBy(20)
    })
    act(() => {
      result.current[1].turnBy(42)
    })

    strictEqual(result.current[0].isDragging, true)
    strictEqual(result.current[0].camera.angle, 42)
    deepStrictEqual(changes, [])

    act(() => {
      result.current[1].snap()
    })

    deepStrictEqual(changes, [{ ...HOME, angle: 45 }])
    strictEqual(result.current[0].isDragging, false)
  })
})
