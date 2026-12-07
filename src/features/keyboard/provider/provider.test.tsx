import { deepStrictEqual, match, strictEqual } from "node:assert"
import { afterEach, describe, test } from "node:test"
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { Component, useEffect, useState } from "react"
import type { ReactNode } from "react"
import { createPortal } from "react-dom"

import { KeyboardProvider } from "./provider.js"
import { useKeyboard } from "../hooks/keyboard/keyboard.js"
import { useKeyboardShortcuts } from "../hooks/keyboard-shortcuts/keyboard-shortcuts.js"
import { KeyboardLayer } from "../layer/layer.js"
import type { ShortcutEntry } from "../types.js"

/** Build a shortcut that counts its runs */
const buildShortcut = (label: string) => {
  const runs: string[] = []

  return {
    shortcut: {
      label,
      run: () => {
        runs.push(label)
      },
    },
    runs,
  }
}

const pressKey = (key: string, target: Element = document.body) => {
  fireEvent.keyDown(target, { key })
}

/** Show the active layer's path and what the user can press */
const Probe = () => {
  const shortcuts = useKeyboardShortcuts()

  return (
    <output data-testid="probe">
      {shortcuts
        .map(({ keys, layer }) => `${layer}:${keys.join(",")}`)
        .join(" ")}
    </output>
  )
}

/** Catch an error a child throws, and show its message */
class Boundary extends Component<
  { children: ReactNode },
  { message?: string }
> {
  static getDerivedStateFromError(error: Error) {
    return { message: error.message }
  }

  override state: { message?: string } = {}

  override render() {
    const { children } = this.props
    const { message } = this.state

    return message === undefined ? (
      children
    ) : (
      <p data-testid="error">{message}</p>
    )
  }
}

// node:test has no global afterEach for @testing-library to hook into
afterEach(cleanup)

void describe("features/keyboard/provider :: KeyboardProvider :: valid", () => {
  void test("given [a base key, no layer active] should [run it]", () => {
    const help = buildShortcut("Settings")
    const Base = () => {
      useKeyboard({ "?,F1": help.shortcut })

      return null
    }

    render(
      <KeyboardProvider>
        <Base />
      </KeyboardProvider>
    )
    pressKey("F1")

    deepStrictEqual(help.runs, ["Settings"])
  })

  void test("given [focus in a layer] should [run its key, and base's]", () => {
    const edit = buildShortcut("Edit mode")
    const help = buildShortcut("Settings")
    const Base = () => {
      useKeyboard({ "?": help.shortcut })

      return null
    }

    render(
      <KeyboardProvider>
        <Base />
        <KeyboardLayer name="workspace" shortcuts={{ e: edit.shortcut }}>
          <button type="button">Scene</button>
        </KeyboardLayer>
      </KeyboardProvider>
    )
    pressKey("e")
    act(() => {
      screen.getByRole("button", { name: "Scene" }).focus()
    })
    pressKey("e")
    pressKey("?")

    deepStrictEqual(edit.runs, ["Edit mode"])
    deepStrictEqual(help.runs, ["Settings"])
  })

  void test("given [a key the active layer lacks, which its parent binds] should [skip the parent]", () => {
    const edit = buildShortcut("Edit mode")
    const close = buildShortcut("Close")

    render(
      <KeyboardProvider>
        <KeyboardLayer name="workspace" shortcuts={{ e: edit.shortcut }}>
          <KeyboardLayer name="settings" shortcuts={{ Escape: close.shortcut }}>
            <button type="button">Color</button>
          </KeyboardLayer>
        </KeyboardLayer>
        <Probe />
      </KeyboardProvider>
    )
    act(() => {
      screen.getByRole("button", { name: "Color" }).focus()
    })
    pressKey("e")

    strictEqual(
      screen.getByTestId("probe").textContent,
      "workspace.settings:Escape"
    )
    deepStrictEqual(edit.runs, [])
  })

  void test("given [a layer in a portal] should [nest its path in the layer that renders the portal]", () => {
    const close = buildShortcut("Close")

    render(
      <KeyboardProvider>
        <KeyboardLayer name="workspace">
          {createPortal(
            <KeyboardLayer
              name="settings"
              shortcuts={{ Escape: close.shortcut }}>
              <button type="button">Color</button>
            </KeyboardLayer>,
            document.body
          )}
        </KeyboardLayer>
        <Probe />
      </KeyboardProvider>
    )
    act(() => {
      screen.getByRole("button", { name: "Color" }).focus()
    })

    strictEqual(
      screen.getByTestId("probe").textContent,
      "workspace.settings:Escape"
    )
  })

  void test("given [the active layer unmounts] should [activate its parent]", () => {
    const edit = buildShortcut("Edit mode")
    const Workspace = () => {
      const [isOpen, setIsOpen] = useState(true)

      return (
        <KeyboardLayer name="workspace" shortcuts={{ e: edit.shortcut }}>
          <button
            type="button"
            onClick={() => {
              setIsOpen(false)
            }}>
            Close
          </button>
          {isOpen && (
            <KeyboardLayer name="settings">
              <button type="button">Color</button>
            </KeyboardLayer>
          )}
        </KeyboardLayer>
      )
    }

    render(
      <KeyboardProvider>
        <Workspace />
      </KeyboardProvider>
    )
    act(() => {
      screen.getByRole("button", { name: "Color" }).focus()
    })
    // A click that leaves the focus where it was, as on a toolbar
    act(() => {
      screen.getByRole("button", { name: "Close" }).click()
    })
    pressKey("e")

    deepStrictEqual(edit.runs, ["Edit mode"])
  })

  void test("given [a pointer press outside every layer] should [make base active]", () => {
    const edit = buildShortcut("Edit mode")
    const help = buildShortcut("Settings")
    const Base = () => {
      useKeyboard({ e: help.shortcut })

      return null
    }

    render(
      <KeyboardProvider>
        <Base />
        <KeyboardLayer name="workspace" shortcuts={{ e: edit.shortcut }}>
          <p>Scene</p>
        </KeyboardLayer>
        <p>Margin</p>
      </KeyboardProvider>
    )
    fireEvent.pointerDown(screen.getByText("Scene"))
    fireEvent.pointerDown(screen.getByText("Margin"))
    pressKey("e")

    deepStrictEqual(edit.runs, [])
    deepStrictEqual(help.runs, ["Settings"])
  })

  void test("given [focus that moves outside every layer] should [make base active]", () => {
    const edit = buildShortcut("Edit mode")

    render(
      <KeyboardProvider>
        <KeyboardLayer name="workspace" shortcuts={{ e: edit.shortcut }}>
          <button type="button">Scene</button>
        </KeyboardLayer>
        <a href="#top">Page link</a>
      </KeyboardProvider>
    )
    act(() => {
      screen.getByRole("button", { name: "Scene" }).focus()
    })
    act(() => {
      screen.getByRole("link", { name: "Page link" }).focus()
    })
    pressKey("e")

    deepStrictEqual(edit.runs, [])
  })

  void test("given [a press in a layer that focuses a parent outside it] should [keep the layer]", () => {
    const edit = buildShortcut("Edit mode")

    render(
      <KeyboardProvider>
        <div role="tabpanel" tabIndex={0} aria-label="Tab panel">
          <KeyboardLayer name="workspace" shortcuts={{ e: edit.shortcut }}>
            <p>Scene</p>
          </KeyboardLayer>
        </div>
      </KeyboardProvider>
    )
    // A browser focuses the nearest focusable parent of a pressed element
    // that cannot take the focus itself
    fireEvent.pointerDown(screen.getByText("Scene"))
    act(() => {
      screen.getByLabelText("Tab panel").focus()
    })
    fireEvent.pointerUp(screen.getByText("Scene"))
    pressKey("e")

    deepStrictEqual(edit.runs, ["Edit mode"])
  })

  void test("given [a pointer press in a portal of a layer] should [keep that layer]", () => {
    const edit = buildShortcut("Edit mode")

    render(
      <KeyboardProvider>
        <KeyboardLayer name="workspace" shortcuts={{ e: edit.shortcut }}>
          {createPortal(<p>Drawer</p>, document.body)}
        </KeyboardLayer>
      </KeyboardProvider>
    )
    fireEvent.pointerDown(screen.getByText("Drawer"))
    pressKey("e")

    deepStrictEqual(edit.runs, ["Edit mode"])
  })

  void test("given [a child's useKeyboard in a layer] should [add its keys to the layer]", () => {
    const home = buildShortcut("Home")
    const StatusLine = () => {
      const [{ path, isActive }] = useKeyboard({ "0": home.shortcut })

      return <p>{`${path.join(".")} ${isActive ? "active" : "idle"}`}</p>
    }

    render(
      <KeyboardProvider>
        <KeyboardLayer name="workspace">
          <StatusLine />
        </KeyboardLayer>
      </KeyboardProvider>
    )
    strictEqual(screen.getByText(/workspace/).textContent, "workspace idle")

    fireEvent.pointerDown(screen.getByText(/workspace/))
    pressKey("0")

    strictEqual(screen.getByText(/workspace/).textContent, "workspace active")
    deepStrictEqual(home.runs, ["Home"])
  })
})

void describe("features/keyboard/provider :: KeyboardProvider :: edge", () => {
  void test("given [focus moving into a layer] should [not re-render a base useKeyboard]", () => {
    const renders: string[] = []
    const Base = () => {
      useKeyboard({ "?": buildShortcut("Settings").shortcut })
      renders.push("base")

      return null
    }

    render(
      <KeyboardProvider>
        <Base />
        <KeyboardLayer name="workspace">
          <button type="button">Scene</button>
        </KeyboardLayer>
      </KeyboardProvider>
    )
    const before = renders.length

    act(() => {
      screen.getByRole("button", { name: "Scene" }).focus()
    })

    strictEqual(renders.length, before)
  })

  void test("given [a new label on the same key] should [list the new label]", () => {
    const Mode = () => {
      const [isEdit, setIsEdit] = useState(true)

      useKeyboard({
        Escape: {
          label: isEdit ? "Normal mode" : "Clear the selection",
          run: () => undefined,
        },
      })

      return (
        <button
          type="button"
          onClick={() => {
            setIsEdit(false)
          }}>
          Normal
        </button>
      )
    }
    const Labels = () => (
      <output data-testid="labels">
        {useKeyboardShortcuts()
          .map(({ label }) => label)
          .join(", ")}
      </output>
    )

    render(
      <KeyboardProvider>
        <Mode />
        <Labels />
      </KeyboardProvider>
    )
    act(() => {
      screen.getByRole("button", { name: "Normal" }).click()
    })

    strictEqual(screen.getByTestId("labels").textContent, "Clear the selection")
  })

  void test("given [a listed shortcut run after its state changed] should [run with the new state]", () => {
    const counts: number[] = []
    const captured: { entries: ShortcutEntry[] } = { entries: [] }
    const Counter = () => {
      const [count, setCount] = useState(0)

      useKeyboard({
        c: {
          label: "Count",
          run: () => {
            counts.push(count)
          },
        },
      })

      return (
        <button
          type="button"
          onClick={() => {
            setCount(1)
          }}>
          Add
        </button>
      )
    }
    const Capture = () => {
      const entries = useKeyboardShortcuts()

      useEffect(() => {
        captured.entries = entries
      })

      return null
    }

    render(
      <KeyboardProvider>
        <Counter />
        <Capture />
      </KeyboardProvider>
    )
    act(() => {
      screen.getByRole("button", { name: "Add" }).click()
    })
    captured.entries[0]?.run(new KeyboardEvent("keydown", { key: "c" }))

    deepStrictEqual(counts, [1])
  })

  void test("given [a layer renamed] should [keep its children's paths]", () => {
    const close = buildShortcut("Close")
    const Workspace = () => {
      const [name, setName] = useState("todo-1")

      return (
        <KeyboardLayer name="workspace">
          <button
            type="button"
            onClick={() => {
              setName("todo-2")
            }}>
            Rename
          </button>
          <KeyboardLayer name={name}>
            <KeyboardLayer
              name="settings"
              shortcuts={{ Escape: close.shortcut }}>
              <button type="button">Color</button>
            </KeyboardLayer>
          </KeyboardLayer>
        </KeyboardLayer>
      )
    }

    render(
      <KeyboardProvider>
        <Workspace />
        <Probe />
      </KeyboardProvider>
    )
    act(() => {
      screen.getByRole("button", { name: "Color" }).focus()
    })
    act(() => {
      screen.getByRole("button", { name: "Rename" }).click()
    })

    strictEqual(
      screen.getByTestId("probe").textContent,
      "workspace.todo-2.settings:Escape"
    )
  })

  void test("given [the active layer renamed] should [keep it active]", () => {
    const remove = buildShortcut("Delete")
    const Todo = () => {
      const [name, setName] = useState("todo-1")

      return (
        <KeyboardLayer name={name} shortcuts={{ x: remove.shortcut }}>
          <button
            type="button"
            onClick={() => {
              setName("todo-2")
            }}>
            Rename
          </button>
        </KeyboardLayer>
      )
    }

    render(
      <KeyboardProvider>
        <KeyboardLayer name="list">
          <Todo />
        </KeyboardLayer>
      </KeyboardProvider>
    )
    act(() => {
      screen.getByRole("button", { name: "Rename" }).focus()
    })
    act(() => {
      screen.getByRole("button", { name: "Rename" }).click()
    })
    pressKey("x")

    deepStrictEqual(remove.runs, ["Delete"])
  })

  void test("given [a key in a text field] should [not run a shortcut]", () => {
    const search = buildShortcut("Search")
    const Base = () => {
      useKeyboard({ "/": search.shortcut })

      return <input aria-label="Name" />
    }

    render(
      <KeyboardProvider>
        <Base />
      </KeyboardProvider>
    )
    pressKey("/", screen.getByRole("textbox", { name: "Name" }))

    deepStrictEqual(search.runs, [])
  })

  void test("given [a key the page already handled] should [not run a shortcut]", () => {
    const close = buildShortcut("Close")
    const Base = () => {
      useKeyboard({ Escape: close.shortcut })

      return (
        <button
          type="button"
          onKeyDown={event => {
            event.preventDefault()
          }}>
          Dialog
        </button>
      )
    }

    render(
      <KeyboardProvider>
        <Base />
      </KeyboardProvider>
    )
    pressKey("Escape", screen.getByRole("button", { name: "Dialog" }))

    deepStrictEqual(close.runs, [])
  })
})

void describe("features/keyboard/provider :: KeyboardProvider :: invalid", () => {
  void test("given [a layer name with a dot] should [throw]", () => {
    render(
      <KeyboardProvider>
        <Boundary>
          <KeyboardLayer name="todo.2" />
        </Boundary>
      </KeyboardProvider>
    )

    match(screen.getByTestId("error").textContent, /letters, digits and "-"/u)
  })

  void test("given [a layer named base, in any case] should [throw]", () => {
    render(
      <KeyboardProvider>
        <Boundary>
          <KeyboardLayer name="Base" />
        </Boundary>
      </KeyboardProvider>
    )

    match(screen.getByTestId("error").textContent, /reserved/u)
  })

  void test("given [two children of a new layer that bind one key] should [name the layer in the error]", () => {
    const edit = buildShortcut("Edit mode")
    const exit = buildShortcut("Exit")
    const Scene = () => {
      useKeyboard({ e: edit.shortcut })

      return null
    }
    const StatusLine = () => {
      useKeyboard({ e: exit.shortcut })

      return null
    }

    render(
      <KeyboardProvider>
        <Boundary>
          <KeyboardLayer name="workspace">
            <Scene />
            <StatusLine />
          </KeyboardLayer>
        </Boundary>
      </KeyboardProvider>
    )

    match(screen.getByTestId("error").textContent, /in the layer "workspace"/u)
  })

  void test("given [a key bound twice in one layer] should [throw, with both labels]", () => {
    const edit = buildShortcut("Edit mode")
    const exit = buildShortcut("Exit")
    const StatusLine = () => {
      useKeyboard({ "x,e": exit.shortcut })

      return null
    }

    render(
      <KeyboardProvider>
        <Boundary>
          <KeyboardLayer name="workspace" shortcuts={{ e: edit.shortcut }}>
            <StatusLine />
          </KeyboardLayer>
        </Boundary>
      </KeyboardProvider>
    )

    match(
      screen.getByTestId("error").textContent,
      /"e" is bound twice in the layer/u
    )
  })

  void test("given [no KeyboardProvider] should [throw]", () => {
    const Base = () => {
      useKeyboard()

      return null
    }

    render(
      <Boundary>
        <Base />
      </Boundary>
    )

    match(screen.getByTestId("error").textContent, /KeyboardProvider/u)
  })
})
