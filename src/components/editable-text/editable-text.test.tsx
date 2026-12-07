import { deepStrictEqual, ok, strictEqual } from "node:assert"
import { describe, test } from "node:test"
import { fireEvent, render, screen } from "@testing-library/react"

import { EditableText } from "./editable-text.js"
import type { EditableTextDiff } from "./editable-text.js"

/** Render an EditableText, type a draft, then change its value from outside */
const renderConflict = ({ diff }: { diff?: EditableTextDiff } = {}) => {
  const saved: string[] = []
  const handleChange = (value: string) => saved.push(value)
  const result = render(
    <EditableText
      label="Name"
      value="Ada"
      diff={diff}
      onChange={handleChange}
    />
  )

  fireEvent.click(screen.getByRole("button", { name: "Edit Name" }))
  fireEvent.change(screen.getByRole("textbox", { name: "Name" }), {
    target: { value: "Ada Lovelace" },
  })
  result.rerender(
    <EditableText
      label="Name"
      value="Ada Byron"
      diff={diff}
      onChange={handleChange}
    />
  )

  return { ...result, saved }
}

void describe("src/components/editable-text/editable-text :: EditableText :: valid", () => {
  void test("given [a draft and Enter] should [save the draft and show the pencil]", () => {
    const saved: string[] = []
    render(
      <EditableText
        label="Name"
        value="Ada"
        onChange={value => saved.push(value)}
      />
    )

    fireEvent.click(screen.getByRole("button", { name: "Edit Name" }))
    fireEvent.change(screen.getByRole("textbox", { name: "Name" }), {
      target: { value: "Ada Lovelace" },
    })
    fireEvent.keyDown(screen.getByRole("textbox", { name: "Name" }), {
      key: "Enter",
    })

    deepStrictEqual(saved, ["Ada Lovelace"])
    ok(screen.getByRole("button", { name: "Edit Name" }))
  })

  void test("given [a draft and a blur] should [save the draft and show the pencil]", () => {
    const saved: string[] = []
    render(
      <EditableText
        label="Name"
        value="Ada"
        onChange={value => saved.push(value)}
      />
    )

    fireEvent.click(screen.getByRole("button", { name: "Edit Name" }))
    fireEvent.change(screen.getByRole("textbox", { name: "Name" }), {
      target: { value: "Ada Lovelace" },
    })
    fireEvent.blur(screen.getByRole("textbox", { name: "Name" }))

    deepStrictEqual(saved, ["Ada Lovelace"])
    ok(screen.getByRole("button", { name: "Edit Name" }))
  })

  void test("given [a draft and Esc] should [save nothing]", () => {
    const saved: string[] = []
    render(
      <EditableText
        label="Name"
        value="Ada"
        onChange={value => saved.push(value)}
      />
    )

    fireEvent.click(screen.getByRole("button", { name: "Edit Name" }))
    fireEvent.change(screen.getByRole("textbox", { name: "Name" }), {
      target: { value: "Ada Lovelace" },
    })
    fireEvent.keyDown(screen.getByRole("textbox", { name: "Name" }), {
      key: "Escape",
    })

    deepStrictEqual(saved, [])
    ok(screen.getByText("Ada"))
  })

  void test("given [a new value during an edit] should [keep the draft and save it only after Keep mine]", () => {
    const saved: string[] = []
    const handleChange = (value: string) => saved.push(value)
    const { rerender } = render(
      <EditableText label="Name" value="Ada" onChange={handleChange} />
    )

    fireEvent.click(screen.getByRole("button", { name: "Edit Name" }))
    fireEvent.change(screen.getByRole("textbox", { name: "Name" }), {
      target: { value: "Ada Lovelace" },
    })
    rerender(
      <EditableText label="Name" value="Ada Byron" onChange={handleChange} />
    )

    const field = screen.getByRole<HTMLInputElement>("textbox", {
      name: "Name",
    })
    strictEqual(field.value, "Ada Lovelace")
    ok(screen.getByRole("note", { name: "Changed while you edited" }))

    fireEvent.keyDown(field, { key: "Enter" })
    deepStrictEqual(saved, [])

    fireEvent.click(screen.getByRole("button", { name: "Keep mine" }))
    fireEvent.keyDown(field, { key: "Enter" })
    deepStrictEqual(saved, ["Ada Lovelace"])
  })
})

void describe("src/components/editable-text/editable-text :: EditableText :: edge", () => {
  void test("given [a conflict and a blur] should [save nothing, and keep the draft open]", () => {
    const { saved } = renderConflict()

    fireEvent.blur(screen.getByRole("textbox", { name: "Name" }))

    deepStrictEqual(saved, [])
    strictEqual(
      screen.getByRole<HTMLInputElement>("textbox", { name: "Name" }).value,
      "Ada Lovelace"
    )
  })

  void test("given [a conflict, in each diff mode] should [show the diff at once only with always, and a Show diff button only with on-demand]", () => {
    const rows: [EditableTextDiff, { hasDiff: boolean; hasButton: boolean }][] =
      [
        ["always", { hasDiff: true, hasButton: false }],
        ["on-demand", { hasDiff: false, hasButton: true }],
        ["never", { hasDiff: false, hasButton: false }],
      ]

    for (const [diff, { hasDiff, hasButton }] of rows) {
      const { container, unmount } = renderConflict({ diff })

      strictEqual(container.querySelector("ins") !== null, hasDiff, diff)
      strictEqual(
        screen.queryByRole("button", { name: "Show diff" }) !== null,
        hasButton,
        diff
      )
      unmount()
    }
  })
})
