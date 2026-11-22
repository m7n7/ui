import { deepStrictEqual, strictEqual } from "node:assert"
import { afterEach, describe, test } from "node:test"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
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

const findInput = () => screen.getByRole("combobox", { name: "Page" })

// Base UI opens the list on typed input only, not on autofill: an input
// event with no `inputType`
const type = (text: string) => {
  fireEvent.input(findInput(), {
    target: { value: text },
    inputType: "insertText",
  })
}

const press = (key: string, modifiers: { ctrlKey?: boolean } = {}) => {
  fireEvent.keyDown(findInput(), { key, ...modifiers })
}

const findOptionNames = () =>
  screen.queryAllByRole("option").map(option => option.textContent)

const findHighlighted = () =>
  screen
    .queryAllByRole("option")
    .find(option => option.hasAttribute("data-highlighted"))?.textContent

void describe("ui/combobox :: Combobox :: valid", () => {
  // node:test does not define a global afterEach, so Testing Library cannot
  // clean up after each test on its own
  afterEach(cleanup)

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

  void test("given [a click on the arrow] should [open the list]", async () => {
    render(<Picker picks={[]} />)

    // Base UI opens the list on the press, in the next frame
    fireEvent.mouseDown(screen.getByRole("button", { name: "Open list" }))

    strictEqual((await screen.findAllByRole("group")).length, 2)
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
    strictEqual((findInput() as HTMLInputElement).value, "CodeBlock")
  })

  void test("given [ArrowDown and ArrowUp] should [move the highlight]", () => {
    render(<Picker picks={[]} />)

    type("c")
    strictEqual(findHighlighted(), "Checkbox Components")

    press("ArrowDown")
    strictEqual(findHighlighted(), "CodeBlock Components")

    press("ArrowUp")
    strictEqual(findHighlighted(), "Checkbox Components")
  })

  void test("given [Ctrl+N and Ctrl+P] should [move the highlight as the arrows do]", () => {
    render(<Picker picks={[]} />)

    type("c")
    press("n", { ctrlKey: true })
    strictEqual(findHighlighted(), "CodeBlock Components")

    press("p", { ctrlKey: true })
    strictEqual(findHighlighted(), "Checkbox Components")
  })

  void test("given [Escape] should [close the list]", () => {
    render(<Picker picks={[]} />)

    type("cb")
    press("Escape")

    deepStrictEqual(findOptionNames(), [])
  })

  void test("given [a query and Escape] should [close the list, put back the picked label and keep the focus]", () => {
    render(<Picker initialValue="/grid" picks={[]} />)

    const input = findInput() as HTMLInputElement

    input.focus()
    type("cb")
    press("Escape")

    deepStrictEqual(findOptionNames(), [])
    strictEqual(input.value, "Grid")
    strictEqual(document.activeElement, input)
  })

  void test("given [a closed list and Escape] should [keep the picked label and blur the input]", () => {
    const picks: string[] = []

    render(<Picker initialValue="/grid" picks={picks} />)

    const input = findInput() as HTMLInputElement

    input.focus()
    type("cb")
    press("Escape")
    press("Escape")

    strictEqual(input.value, "Grid")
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

void describe("ui/combobox :: Combobox :: edge", () => {
  afterEach(cleanup)

  void test("given [a query with no match] should [show one No match row]", () => {
    render(<Picker picks={[]} />)

    type("xz")

    deepStrictEqual(findOptionNames(), [])
    // Base UI ends the status text with a word joiner, U+2060
    strictEqual(screen.getByRole("status").textContent, "No match\u2060")
  })

  void test("given [a picked value] should [show its label in the input]", () => {
    render(<Picker initialValue="/grid" picks={[]} />)

    strictEqual((findInput() as HTMLInputElement).value, "Grid")
  })

  void test("given [a picked value and focus] should [select the label, so typing replaces it]", () => {
    render(<Picker initialValue="/grid" picks={[]} />)

    const input = findInput() as HTMLInputElement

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
