import { deepStrictEqual, ok, strictEqual } from "node:assert"
import { describe, test } from "node:test"
import { fireEvent, render, screen } from "@testing-library/react"

import { GridBox } from "./grid-box.js"

void describe("src/components/grid-box/grid-box :: GridBox :: valid", () => {
  void test("given [hasGrid true] should [draw the grid and no Grid checkbox]", () => {
    const { container } = render(
      <GridBox title="Cells" hasGrid={true}>
        <pre>One glyph per cell</pre>
      </GridBox>
    )

    ok(container.querySelector(".canvas-grid"))
    strictEqual(screen.queryByRole("checkbox", { name: "Grid" }), null)
  })

  void test("given [onChange and a click on its Grid checkbox] should [report true, and draw no grid until the parent passes hasGrid]", () => {
    const changes: boolean[] = []
    const { container } = render(
      <GridBox
        title="Cells"
        hasGrid={false}
        onChange={next => changes.push(next)}>
        <pre>One glyph per cell</pre>
      </GridBox>
    )

    fireEvent.click(screen.getByRole("checkbox", { name: "Grid" }))

    deepStrictEqual(changes, [true])
    strictEqual(container.querySelector(".canvas-grid"), null)
  })
})
