import { deepStrictEqual, ok, strictEqual } from "node:assert"
import { describe, test } from "node:test"
import { fireEvent, render, screen } from "@testing-library/react"

import { ReadMore } from "./read-more.js"

// jsdom has no layout: report a content taller than its clamp, rows of 10px,
// and a ResizeObserver that does nothing
const stubLayout = () => {
  const proto = HTMLElement.prototype
  const computedStyle = Object.getOwnPropertyDescriptor(
    globalThis,
    "getComputedStyle"
  )
  const { getComputedStyle } = globalThis

  Object.defineProperty(globalThis, "getComputedStyle", {
    configurable: true,
    writable: true,
    value: (element: Element) =>
      new Proxy(getComputedStyle(element), {
        get: (style, key): unknown =>
          key === "lineHeight" ? "10px" : Reflect.get(style, key, style),
      }),
  })

  const scrollHeight = Object.getOwnPropertyDescriptor(proto, "scrollHeight")
  const clientHeight = Object.getOwnPropertyDescriptor(proto, "clientHeight")
  const observer = Object.getOwnPropertyDescriptor(globalThis, "ResizeObserver")

  Object.defineProperty(proto, "scrollHeight", {
    configurable: true,
    get: () => 100,
  })
  Object.defineProperty(proto, "clientHeight", {
    configurable: true,
    get: () => 10,
  })
  Object.defineProperty(globalThis, "ResizeObserver", {
    configurable: true,
    writable: true,
    value: class {
      observe() {
        return undefined
      }
      disconnect() {
        return undefined
      }
    },
  })

  return () => {
    for (const [target, name, descriptor] of [
      [proto, "scrollHeight", scrollHeight],
      [proto, "clientHeight", clientHeight],
      [globalThis, "ResizeObserver", observer],
      [globalThis, "getComputedStyle", computedStyle],
    ] as const) {
      if (descriptor) {
        Object.defineProperty(target, name, descriptor)
      } else {
        Reflect.deleteProperty(target, name)
      }
    }
  }
}

void describe("src/components/read-more/read-more :: ReadMore :: valid", () => {
  void test("given [isExpanded true] should [show the content in full, with a See less toggle]", () => {
    const restore = stubLayout()

    try {
      const { container } = render(
        <ReadMore isExpanded={true} onChange={() => undefined}>
          <p>A long text</p>
        </ReadMore>
      )

      ok(screen.getByText("A long text"))
      strictEqual(container.querySelector(".is-cut"), null)
      ok(screen.getByRole("button", { name: "See less" }))
    } finally {
      restore()
    }
  })

  void test("given [a click on See more] should [report true through onChange, and stay cut until the parent passes isExpanded]", () => {
    const restore = stubLayout()

    try {
      const changes: boolean[] = []
      const { container } = render(
        <ReadMore
          isExpanded={false}
          onChange={isExpanded => changes.push(isExpanded)}>
          <p>A long text</p>
        </ReadMore>
      )

      fireEvent.click(screen.getByRole("button", { name: "See more" }))

      deepStrictEqual(changes, [true])
      strictEqual(
        screen
          .getByRole("button", { name: "See more" })
          .getAttribute("aria-expanded"),
        "false"
      )
      strictEqual(screen.queryByRole("button", { name: "See less" }), null)
      ok(container.querySelector(".is-cut"))
    } finally {
      restore()
    }
  })
})
