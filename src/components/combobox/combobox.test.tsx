import { deepStrictEqual, strictEqual } from "node:assert"
import { describe, test } from "node:test"
import { fireEvent, render, screen } from "@testing-library/react"
import { useState } from "react"

import { Combobox } from "./combobox.js"
import type { ComboboxGroup } from "./combobox.js"
import { Label } from "../label/label.js"

const GROUPS: ComboboxGroup[] = [
  {
    label: "Foundations",
    items: [
      { value: "/grid", label: "Grid" },
      { value: "/type", label: "Type" },
    ],
  },
  {
    label: "Components",
    items: [
      { value: "/checkbox", label: "Checkbox" },
      { value: "/code-block", label: "CodeBlock" },
      { value: "/color-scheme-switch", label: "ColorSchemeSwitch" },
    ],
  },
]

/** Keeps the picked value, as a page picker does, and logs each pick */
const Picker = ({
  initialValue,
  picks,
}: {
  initialValue?: string
  picks: string[]
}) => {
  const [value, setValue] = useState(initialValue)

  return (
    <div data-asd14-theme="gruvbox" data-asd14-color-scheme="dark">
      <Combobox
        aria-label="Page"
        groups={GROUPS}
        value={value}
        placeholder="Search pages"
        onChange={nextValue => {
          picks.push(nextValue)
          setValue(nextValue)
        }}
      />
    </div>
  )
}

const getInput = () =>
  screen.getByRole<HTMLInputElement>("combobox", { name: "Page" })

// Base UI opens the list on typed input only, not on autofill: an input
// event with no `inputType`
const type = (text: string) => {
  fireEvent.input(getInput(), {
    target: { value: text },
    inputType: "insertText",
  })
}

const press = (key: string, modifiers: { ctrlKey?: boolean } = {}) => {
  fireEvent.keyDown(getInput(), { key, ...modifiers })
}

const findOptionNames = () =>
  screen.queryAllByRole("option").map(option => option.textContent)

const findHighlighted = () =>
  screen
    .queryAllByRole("option")
    .find(option => option.hasAttribute("data-highlighted"))?.textContent

void describe("src/components/combobox/combobox :: Combobox :: valid", () => {
  void test("given [an empty query] should [list the groups in order, each with its label]", () => {
    render(<Picker picks={[]} />)

    press("ArrowDown")

    deepStrictEqual(
      screen.getAllByRole("group").map(group => group.textContent),
      ["FoundationsGridType", "ComponentsCheckboxCodeBlockColorSchemeSwitch"]
    )
    deepStrictEqual(
      screen
        .getAllByRole("group")
        .map(group => group.getAttribute("aria-labelledby") !== null),
      [true, true]
    )
  })

  void test("given [a query] should [list the matches best first, each with its group]", () => {
    render(<Picker picks={[]} />)

    type("cb")

    deepStrictEqual(findOptionNames(), [
      "CodeBlock Components",
      "Checkbox Components",
    ])
  })

  void test("given [a query] should [mark the matched letters]", () => {
    render(<Picker picks={[]} />)

    type("cb")

    const [codeBlock] = screen.getAllByRole("option")

    deepStrictEqual(
      [...(codeBlock?.querySelectorAll("mark") ?? [])].map(
        mark => mark.textContent
      ),
      ["C", "B"]
    )
  })

  void test("given [a query and Enter] should [pick the best match]", () => {
    const picks: string[] = []

    render(<Picker picks={picks} />)

    type("cb")
    press("Enter")

    deepStrictEqual(picks, ["/code-block"])
    strictEqual(getInput().value, "CodeBlock")
  })

  void test("given [Ctrl+N and Ctrl+P] should [move the highlight as the arrows do]", () => {
    render(<Picker picks={[]} />)

    type("c")
    press("n", { ctrlKey: true })
    strictEqual(findHighlighted(), "CodeBlock Components")

    press("p", { ctrlKey: true })
    strictEqual(findHighlighted(), "Checkbox Components")
  })

  void test("given [a query, Escape, then Escape again] should [close the list and put back the picked label, then blur the input]", () => {
    const picks: string[] = []

    render(<Picker initialValue="/grid" picks={picks} />)

    const input = getInput()

    input.focus()
    type("cb")
    press("Escape")

    deepStrictEqual(findOptionNames(), [], "the first Escape closes the list")
    strictEqual(input.value, "Grid")
    strictEqual(document.activeElement, input)

    press("Escape")

    strictEqual(input.value, "Grid", "the second Escape keeps the label")
    strictEqual(document.activeElement === input, false)
    deepStrictEqual(picks, [])
  })

  void test("given [an id and a Label for it] should [take the Label's text as its name]", () => {
    render(
      <div data-asd14-theme="gruvbox" data-asd14-color-scheme="dark">
        <Label htmlFor="text-font">Text font</Label>
        <Combobox
          id="text-font"
          groups={GROUPS}
          value={undefined}
          onChange={() => {}}
        />
      </div>
    )

    strictEqual(
      screen.getByRole("combobox", { name: "Text font" }).id,
      "text-font"
    )
  })
})

void describe("src/components/combobox/combobox :: Combobox :: edge", () => {
  void test("given [a query with no match] should [show one No match row]", () => {
    render(<Picker picks={[]} />)

    type("xz")

    deepStrictEqual(findOptionNames(), [])
    // Base UI ends the status text with a word joiner, U+2060
    strictEqual(screen.getByRole("status").textContent, "No match\u2060")
  })

  void test("given [a picked value] should [show its label in the input]", () => {
    render(<Picker initialValue="/grid" picks={[]} />)

    strictEqual(getInput().value, "Grid")
  })

  void test("given [a picked value and focus] should [select the label, so typing replaces it]", () => {
    render(<Picker initialValue="/grid" picks={[]} />)

    const input = getInput()

    fireEvent.focus(input)

    deepStrictEqual(
      [input.selectionStart, input.selectionEnd],
      [0, "Grid".length]
    )
  })

  void test("given [Ctrl and another key] should [leave the highlight]", () => {
    render(<Picker picks={[]} />)

    type("c")
    press("a", { ctrlKey: true })

    strictEqual(findHighlighted(), "Checkbox Components")
  })

  void test("given [a picked value and an open list] should [list every group]", () => {
    render(<Picker initialValue="/code-block" picks={[]} />)

    press("ArrowDown")

    strictEqual(screen.getAllByRole("group").length, 2)
  })
})
