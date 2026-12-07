import { deepStrictEqual, strictEqual } from "node:assert"
import { describe, test } from "node:test"
import { fireEvent, render, screen } from "@testing-library/react"

import { Slider } from "./slider.js"

void describe("src/components/slider/slider :: Slider :: valid", () => {
  void test("given [a value] should [show it on the thumb]", () => {
    render(<Slider aria-label="Zoom" value={30} onChange={() => undefined} />)

    strictEqual(
      screen.getByLabelText("Zoom").getAttribute("aria-valuenow"),
      "30"
    )
  })

  void test("given [a press of ArrowRight] should [report the next value through onChange, and keep the old one until the parent passes value]", () => {
    const changes: number[] = []
    render(
      <Slider
        aria-label="Zoom"
        value={30}
        onChange={value => changes.push(value)}
      />
    )

    fireEvent.keyDown(screen.getByLabelText("Zoom"), {
      key: "ArrowRight",
    })

    deepStrictEqual(changes, [31])
    strictEqual(
      screen.getByLabelText("Zoom").getAttribute("aria-valuenow"),
      "30"
    )
  })
})
