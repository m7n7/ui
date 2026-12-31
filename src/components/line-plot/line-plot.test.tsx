import { ok, strictEqual } from "node:assert"
import { describe, test } from "node:test"
import { render, screen } from "@testing-library/react"

import { LinePlot } from "./line-plot.js"

// jsdom has no layout, so an observer has nothing to report
Object.defineProperty(globalThis, "ResizeObserver", {
  configurable: true,
  value: class {
    observe() {
      return undefined
    }
    disconnect() {
      return undefined
    }
  },
})

void describe("src/components/line-plot/line-plot :: LinePlot :: valid", () => {
  void test("given [two lines] should [name each one with its last value]", () => {
    render(
      <LinePlot
        aria-label="Total return"
        series={[
          {
            name: "Before costs",
            points: [
              { x: 0, y: 0 },
              { x: 1, y: 5 },
            ],
          },
          {
            name: "After costs",
            points: [
              { x: 0, y: 0 },
              { x: 1, y: 3 },
            ],
          },
        ]}
        formatY={y => `${y}bp`}
      />
    )

    ok(screen.getByText("Before costs").textContent.endsWith("5bp"))
    ok(screen.getByText("After costs").textContent.endsWith("3bp"))
  })
})

void describe("src/components/line-plot/line-plot :: LinePlot :: edge", () => {
  void test("given [a value that is NaN] should [break the line there, and draw the rest]", () => {
    const { container } = render(
      <LinePlot
        aria-label="Total return"
        series={[
          {
            name: "After costs",
            points: [
              { x: 0, y: 1 },
              { x: 1, y: Number.NaN },
              { x: 2, y: 2 },
            ],
          },
        ]}
      />
    )

    strictEqual(container.innerHTML.includes("NaN"), false)
  })
})
