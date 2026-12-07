import { ok, strictEqual } from "node:assert"
import { describe, test } from "node:test"
import { render, screen } from "@testing-library/react"
import { createRef } from "react"

import { Button } from "./button.js"
import type { ButtonSize } from "./button.js"

void describe("src/components/button/button :: Button :: valid", () => {
  void test("given [a label] should [render a button of type button]", () => {
    render(<Button>Save</Button>)

    strictEqual(
      screen.getByRole("button", { name: "Save" }).getAttribute("type"),
      "button"
    )
  })

  void test("given [a variant and a size] should [add their classes]", () => {
    render(
      <Button variant="secondary" size="sm">
        Delete
      </Button>
    )

    const { classList } = screen.getByRole("button", { name: "Delete" })

    ok(classList.contains("base"))
    ok(classList.contains("variant-secondary"))
    ok(classList.contains("size-sm"))
  })

  void test("given [each size] should [add its class]", () => {
    const sizes: ButtonSize[] = ["sm", "md", "lg", "icon", "inline"]

    for (const size of sizes) {
      const { unmount } = render(
        <Button variant="ghost" size={size}>
          Copy
        </Button>
      )

      ok(
        screen
          .getByRole("button", { name: "Copy" })
          .classList.contains(`size-${size}`),
        size
      )
      unmount()
    }
  })

  // typecheck:tests checks this test, through its @ts-expect-error
  void test("given [size inline] should [accept only ghost and link]", () => {
    render(
      <>
        <Button variant="link" size="inline">
          Docs
        </Button>
        {/* @ts-expect-error -- size inline has no pixel for the border of a raised variant */}
        <Button variant="input" size="inline">
          Copy
        </Button>
      </>
    )
  })

  void test("given [a ref] should [point it at the button]", () => {
    const ref = createRef<HTMLButtonElement>()

    render(<Button ref={ref}>Save</Button>)

    strictEqual(ref.current, screen.getByRole("button", { name: "Save" }))
  })
})

void describe("src/components/button/button :: Button :: edge", () => {
  void test("given [a type] should [keep it]", () => {
    render(<Button type="submit">Send</Button>)

    strictEqual(
      screen.getByRole("button", { name: "Send" }).getAttribute("type"),
      "submit"
    )
  })

  void test("given [a className] should [keep the classes of the variant]", () => {
    render(<Button className="ml-auto">Save</Button>)

    const { classList } = screen.getByRole("button", { name: "Save" })

    ok(classList.contains("ml-auto"))
    ok(classList.contains("variant-solid"))
  })
})
