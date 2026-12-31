import { deepStrictEqual } from "node:assert"
import { afterEach, describe, test } from "node:test"
import { cleanup, render, screen } from "@testing-library/react"

import { toCellSize } from "./cell-size.js"

void describe("src/utils/cell-size :: toCellSize :: valid", () => {
  afterEach(cleanup)

  void test("given [an element whose cell is zoomed to 75%] should [return the pixels of that cell]", () => {
    render(
      <div
        ref={element => {
          element?.style.setProperty("--mtnt-unit-column", "6px")
          element?.style.setProperty("--mtnt-unit-row", "12px")
        }}>
        node
      </div>
    )

    deepStrictEqual(toCellSize(screen.getByText("node")), {
      width: 6,
      height: 12,
    })
  })
})

void describe("src/utils/cell-size :: toCellSize :: edge", () => {
  afterEach(cleanup)

  void test("given [an element outside a ThemeProvider] should [return a cell at 100%]", () => {
    render(<div>node</div>)

    deepStrictEqual(toCellSize(screen.getByText("node")), {
      width: 8,
      height: 16,
    })
  })
})
