import { deepStrictEqual, strictEqual, throws } from "node:assert"
import { describe, test } from "node:test"

import { formatKey, isTextField, parseKey, toKey } from "./keys.js"

/** Build an input with a `type` attribute, as written in the HTML */
const buildInput = (type: string): HTMLInputElement => {
  const input = document.createElement("input")

  input.setAttribute("type", type)

  return input
}

void describe("utils/keys :: isTextField :: valid", () => {
  void test("given [a text input] should [return true]", () => {
    strictEqual(isTextField(buildInput("text")), true)
  })

  void test("given [a textarea] should [return true]", () => {
    strictEqual(isTextField(document.createElement("textarea")), true)
  })

  void test("given [a checkbox] should [return false]", () => {
    strictEqual(isTextField(buildInput("checkbox")), false)
  })

  void test("given [a button] should [return false]", () => {
    strictEqual(isTextField(document.createElement("button")), false)
  })
})

void describe("utils/keys :: isTextField :: edge", () => {
  void test("given [a select] should [return true]", () => {
    strictEqual(isTextField(document.createElement("select")), true)
  })

  void test("given [a type in capitals] should [return true]", () => {
    strictEqual(isTextField(buildInput("Search")), true)
  })

  void test("given [an unknown type, which the browser reads as text] should [return true]", () => {
    strictEqual(isTextField(buildInput("foo")), true)
  })

  void test("given [an input without a type] should [return true]", () => {
    strictEqual(isTextField(document.createElement("input")), true)
  })
})

/** Build a keydown event, eg. Ctrl+K */
const buildEvent = (init: KeyboardEventInit) =>
  new KeyboardEvent("keydown", init)

void describe("utils/keys :: toKey :: valid", () => {
  void test("given [Ctrl+K] should [return ctrl+k]", () => {
    strictEqual(
      toKey(buildEvent({ key: "k", code: "KeyK", ctrlKey: true })),
      "ctrl+k"
    )
  })

  void test("given [Shift+/, which types ?] should [leave out shift]", () => {
    strictEqual(
      toKey(buildEvent({ key: "?", code: "Slash", shiftKey: true })),
      "?"
    )
  })

  void test("given [Shift+K] should [return K]", () => {
    strictEqual(
      toKey(buildEvent({ key: "K", code: "KeyK", shiftKey: true })),
      "K"
    )
  })

  void test("given [Shift+Tab, a named key] should [keep shift]", () => {
    strictEqual(
      toKey(buildEvent({ key: "Tab", code: "Tab", shiftKey: true })),
      "shift+Tab"
    )
  })

  void test("given [the space bar] should [return Space]", () => {
    strictEqual(toKey(buildEvent({ key: " ", code: "Space" })), "Space")
  })

  void test("given [every modifier] should [list them as ctrl, alt, shift, meta]", () => {
    strictEqual(
      toKey(
        buildEvent({
          key: "Tab",
          code: "Tab",
          ctrlKey: true,
          altKey: true,
          shiftKey: true,
          metaKey: true,
        })
      ),
      "ctrl+alt+shift+meta+Tab"
    )
  })
})

void describe("utils/keys :: toKey :: edge", () => {
  void test("given [Option+Space on a Mac, which types a non-breaking space] should [return alt+Space]", () => {
    strictEqual(
      toKey(buildEvent({ key: "\u00A0", code: "Space", altKey: true })),
      "alt+Space"
    )
  })

  void test("given [Option+K on a Mac, which types ˚] should [read the letter from the physical key]", () => {
    strictEqual(
      toKey(buildEvent({ key: "˚", code: "KeyK", altKey: true })),
      "alt+k"
    )
  })

  void test("given [Option+1 on a Mac, which types ¡] should [read the digit from the physical key]", () => {
    strictEqual(
      toKey(buildEvent({ key: "¡", code: "Digit1", altKey: true })),
      "alt+1"
    )
  })

  void test("given [K with Caps Lock on, and no Shift] should [return k]", () => {
    strictEqual(toKey(buildEvent({ key: "K", code: "KeyK" })), "k")
  })

  void test("given [Ctrl+Alt+Shift+/ on a US layout] should [leave out shift]", () => {
    strictEqual(
      toKey(
        buildEvent({
          key: "?",
          code: "Slash",
          ctrlKey: true,
          altKey: true,
          shiftKey: true,
        })
      ),
      "ctrl+alt+?"
    )
  })
})

void describe("utils/keys :: parseKey :: valid", () => {
  void test("given [alt with a letter, a digit or a named key] should [return it]", () => {
    deepStrictEqual(
      ["alt+k", "alt+1", "alt+ArrowUp", "alt+Space"].flatMap(key =>
        parseKey(key)
      ),
      ["alt+k", "alt+1", "alt+ArrowUp", "alt+Space"]
    )
  })

  void test("given [ctrl+k] should [return it]", () => {
    deepStrictEqual(parseKey("ctrl+k"), ["ctrl+k"])
  })

  void test("given [modifiers in another order and case] should [sort them, in lowercase]", () => {
    deepStrictEqual(parseKey("Meta+Shift+Ctrl+Tab"), ["ctrl+shift+meta+Tab"])
  })

  void test("given [$mod on a Mac] should [return meta]", () => {
    deepStrictEqual(parseKey("$mod+k", { isApple: true }), ["meta+k"])
  })

  void test("given [$mod elsewhere] should [return ctrl]", () => {
    deepStrictEqual(parseKey("$mod+k", { isApple: false }), ["ctrl+k"])
  })

  void test("given [shift with a letter] should [return the capital]", () => {
    deepStrictEqual(parseKey("shift+k"), ["K"])
  })

  void test("given [[Shift]+?] should [return ?]", () => {
    deepStrictEqual(parseKey("[Shift]+?"), ["?"])
  })

  void test("given [ctrl+shift+?] should [leave out shift]", () => {
    deepStrictEqual(parseKey("ctrl+shift+?"), ["ctrl+?"])
  })

  void test("given [space in any case] should [return Space]", () => {
    deepStrictEqual(parseKey("ctrl+space"), ["ctrl+Space"])
  })

  void test("given [[shift] with a named key] should [return it with and without shift]", () => {
    deepStrictEqual(parseKey("[shift]+Tab"), ["Tab", "shift+Tab"])
  })
})

void describe("utils/keys :: parseKey :: edge", () => {
  void test("given [+ and -, eg. for zoom] should [return them]", () => {
    deepStrictEqual(parseKey("+"), ["+"])
    deepStrictEqual(parseKey("-"), ["-"])
  })

  void test("given [a modifier and +] should [return them]", () => {
    deepStrictEqual(parseKey("ctrl++"), ["ctrl++"])
    deepStrictEqual(parseKey("$mod+-", { isApple: true }), ["meta+-"])
  })

  void test("given [+ that Shift types] should [match the key press]", () => {
    strictEqual(
      parseKey("[shift]++").includes(
        toKey(buildEvent({ key: "+", code: "Equal", shiftKey: true }))
      ),
      true
    )
  })
})

void describe("utils/keys :: parseKey :: invalid", () => {
  void test("given [a modifier with no name] should [throw]", () => {
    throws(() => parseKey("ctrl+"), /name/u)
  })

  void test("given [alt with a punctuation key, which a Mac cannot match] should [throw]", () => {
    throws(() => parseKey("alt+?"), /Mac/u)
    throws(() => parseKey("ctrl+alt+/"), /Mac/u)
  })

  void test("given [an empty key] should [throw]", () => {
    throws(() => parseKey(""), /empty/u)
  })

  void test("given [a key with spaces around it] should [throw]", () => {
    throws(() => parseKey(" E"), /space/u)
  })

  void test("given [an unknown modifier] should [throw]", () => {
    throws(() => parseKey("hyper+k"), /hyper/u)
  })
})

void describe("utils/keys :: parseKey, toKey :: valid", () => {
  void test("given [a shortcut and the key press it names] should [match]", () => {
    const pairs: [string, KeyboardEventInit][] = [
      ["$mod+k", { key: "k", code: "KeyK", ctrlKey: true }],
      ["[Shift]+?", { key: "?", code: "Slash", shiftKey: true }],
      ["alt+k", { key: "˚", code: "KeyK", altKey: true }],
      [
        "shift+ctrl+K",
        { key: "K", code: "KeyK", ctrlKey: true, shiftKey: true },
      ],
      ["Escape", { key: "Escape", code: "Escape" }],
    ]

    for (const [shortcut, init] of pairs) {
      strictEqual(
        parseKey(shortcut, { isApple: false }).includes(
          toKey(buildEvent(init))
        ),
        true,
        shortcut
      )
    }
  })
})

void describe("utils/keys :: formatKey :: valid", () => {
  void test("given [a letter] should [show it as is]", () => {
    strictEqual(formatKey("e"), "e")
    strictEqual(formatKey("E"), "E")
  })

  void test("given [Escape] should [show Esc]", () => {
    strictEqual(formatKey("Escape"), "Esc")
  })

  void test("given [a modifier and a letter] should [join their names, the letter in capitals]", () => {
    strictEqual(formatKey("ctrl+k"), "Ctrl+K")
  })

  void test("given [a modifier and a letter, on a Mac] should [show the symbol, unjoined]", () => {
    strictEqual(formatKey("meta+k", { isApple: true }), "⌘K")
  })

  void test("given [several modifiers, on a Mac] should [show them in the order of its menus]", () => {
    strictEqual(formatKey("ctrl+alt+meta+k", { isApple: true }), "⌃⌥⌘K")
  })
})

void describe("utils/keys :: formatKey :: edge", () => {
  void test("given [+ with a modifier] should [show +]", () => {
    strictEqual(formatKey("ctrl++"), "Ctrl++")
    strictEqual(formatKey("meta++", { isApple: true }), "⌘+")
  })

  void test("given [a modifier and a capital letter] should [show Shift]", () => {
    strictEqual(formatKey("ctrl+K"), "Ctrl+Shift+K")
    strictEqual(formatKey("meta+K", { isApple: true }), "⇧⌘K")
  })

  void test("given [Shift and a key name] should [show Shift]", () => {
    strictEqual(formatKey("shift+Tab"), "Shift+Tab")
  })

  void test("given [a character Shift typed] should [show the character alone]", () => {
    strictEqual(formatKey("?"), "?")
  })

  void test("given [an arrow key with a modifier] should [show its arrow]", () => {
    strictEqual(formatKey("alt+ArrowUp"), "Alt+↑")
  })

  void test("given [each key parseKey returns] should [format it]", () => {
    deepStrictEqual(
      parseKey("[shift]+Tab").map(key => formatKey(key)),
      ["Tab", "Shift+Tab"]
    )
  })
})
