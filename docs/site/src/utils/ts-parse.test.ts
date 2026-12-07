import { deepStrictEqual, strictEqual, throws } from "node:assert"
import { describe, test } from "node:test"

import { findContract, getContract } from "./ts-parse.ts"
import type { ContractMember } from "./ts-parse.ts"

const HOOK_SOURCE = [
  'import type { RefCallback } from "react"',
  "",
  "/** The options of the hook */",
  "type UseThingProps = {",
  "  /**",
  "   * Whether the element takes an event. An event it does not take",
  "   * scrolls the page, as usual",
  "   *",
  "   * @default every event",
  "   */",
  "  shouldHandle?: (event: WheelEvent) => boolean",
  "  /** Called on each event, eg. `{ x: 1 }` */",
  "  onMove: (",
  "    delta: { dx: number; dy: number },",
  "    event: PointerEvent",
  "  ) => void",
  '  "aria-label"?: string',
  "}",
  "",
  "type UseThingFn = (",
  "  props: UseThingProps",
  ") => readonly [isActive: boolean, ref: RefCallback<HTMLElement>]",
  "",
  'type SceneProps = Partial<Omit<Settings, "planes">> & {',
  "  planes: Plane[]",
  "}",
  "",
  "type WideSceneProps = Partial<",
  '  Omit<Settings, "planes" | "isCameraSnapped" | "zoomStep" | "angleStep">',
  "> & {",
  "  planes: Plane[]",
  "  onSelect?: (id: string) => void",
  "}",
  "",
  "type UseThingResult = readonly [",
  "  /** Whether a gesture runs */",
  "  isActive: boolean,",
  "  ref: RefCallback<HTMLElement>,",
  "]",
  "",
  "const useThing: UseThingFn = () => {",
  '  const label = "a { brace"',
  "}",
].join("\n")

/** The member of a name, or a throw, so a test reads it without a check */
const getMember = (typeName: string, memberName: string) => {
  const member = getContract(HOOK_SOURCE, typeName).members.find(
    ({ name }) => name === memberName
  )
  if (member === undefined) throw new TypeError(`No member ${memberName}`)

  return member
}

void describe("docs/site/src/utils/ts-parse :: getContract :: valid", () => {
  void test("given [a member of a function type] should [list its named parameters]", () => {
    deepStrictEqual(getMember("UseThingProps", "onMove").parameters, [
      { name: "delta", type: "{ dx: number; dy: number }" },
      { name: "event", type: "PointerEvent" },
    ])
    deepStrictEqual(getMember("UseThingProps", "aria-label").parameters, [])
  })

  void test("given [a type of an object] should [list each member, in order]", () => {
    deepStrictEqual(
      getContract(HOOK_SOURCE, "UseThingProps").members.map(
        ({ name, isOptional }) => ({ name, isOptional })
      ),
      [
        { name: "shouldHandle", isOptional: true },
        { name: "onMove", isOptional: false },
        { name: "aria-label", isOptional: true },
      ]
    )
  })

  void test("given [a member with a comment] should [give its comment and its default]", () => {
    const shouldHandle = getMember("UseThingProps", "shouldHandle")

    deepStrictEqual(shouldHandle.comment, [
      "Whether the element takes an event. An event it does not take",
      "scrolls the page, as usual",
      "",
      "@default every event",
    ])
    strictEqual(shouldHandle.defaultValue, "every event")
  })

  void test("given [a type] should [give its text as written, with its comment]", () => {
    strictEqual(
      getContract(HOOK_SOURCE, "UseThingFn").text,
      [
        "type UseThingFn = (",
        "  props: UseThingProps",
        ") => readonly [isActive: boolean, ref: RefCallback<HTMLElement>]",
      ].join("\n")
    )
    strictEqual(
      getContract(HOOK_SOURCE, "UseThingProps").text.split("\n")[0],
      "/** The options of the hook */"
    )
  })

  void test("given [a member over several lines] should [give its type on one line]", () => {
    strictEqual(
      getMember("UseThingProps", "onMove").type,
      "(delta: { dx: number; dy: number }, event: PointerEvent) => void"
    )
  })

  void test("given [a readonly tuple with named members] should [list each member, its comment and its type]", () => {
    deepStrictEqual(
      getContract(HOOK_SOURCE, "UseThingResult").members.map(
        ({ name, comment, type }) => ({ name, comment, type })
      ),
      [
        {
          name: "isActive",
          comment: ["Whether a gesture runs"],
          type: "boolean",
        },
        { name: "ref", comment: [], type: "RefCallback<HTMLElement>" },
      ]
    )
  })

  void test("given [an intersection with an object] should [list the object's members]", () => {
    deepStrictEqual(
      getContract(HOOK_SOURCE, "SceneProps").members.map(({ name }) => name),
      ["planes"]
    )
  })
})

void describe("docs/site/src/utils/ts-parse :: getContract :: edge", () => {
  void test("given [a generic wrapped over lines, then an object] should [list the object's members]", () => {
    deepStrictEqual(
      getContract(HOOK_SOURCE, "WideSceneProps").members.map(
        ({ name }) => name
      ),
      ["planes", "onSelect"]
    )
  })

  void test("given [a type of a function] should [list its parameters]", () => {
    deepStrictEqual(
      getContract(HOOK_SOURCE, "UseThingFn").members.map(
        ({ name, isOptional, type }) => ({ name, isOptional, type })
      ),
      [{ name: "props", isOptional: false, type: "UseThingProps" }]
    )
  })

  void test("given [a member with no comment] should [give no comment and no default]", () => {
    const label = getMember("UseThingProps", "aria-label")

    deepStrictEqual(label.comment, [])
    strictEqual(label.defaultValue, undefined)
  })
})

void describe("docs/site/src/utils/ts-parse :: getContract :: invalid", () => {
  void test("given [a name no type has] should [throw]", () => {
    throws(() => getContract(HOOK_SOURCE, "UseOtherProps"), /UseOtherProps/)
  })
})

const TYPES_SOURCE = [
  "/** A shortcut */",
  "type Shortcut = {",
  "  /** Its name */",
  "  label: string",
  "}",
].join("\n")

const ENTRY_SOURCE = [
  'import type { Shortcut } from "./types.js"',
  "",
  "type Entry = Shortcut & {",
  "  /** Its keys */",
  "  keys: string[]",
  "}",
].join("\n")

void describe("docs/site/src/utils/ts-parse :: findContract :: valid", () => {
  void test("given [a named side of an &, in another file] should [list its members as the type's own]", () => {
    deepStrictEqual(
      findContract(ENTRY_SOURCE, "Entry", {
        resolveImport: (_source, specifier) =>
          specifier === "./types.js" ? TYPES_SOURCE : undefined,
      })?.members.map(({ name, source }) => [name, source === TYPES_SOURCE]),
      [
        ["label", true],
        ["keys", false],
      ]
    )
  })

  void test("given [a union of objects inside an &] should [keep its branches apart from the other members]", () => {
    const source = [
      "type Props = { tone?: Tone } & (",
      "  | {",
      '      /** @default "md" */',
      '      size?: "md" | "lg"',
      "    }",
      "  | {",
      "      /** Only with a ghost */",
      '      size: "inline"',
      "    }",
      ")",
    ].join("\n")
    const { members, unions } = getContract(source, "Props")
    const toLine = ({ name, isOptional, type }: ContractMember) =>
      `${name}${isOptional ? "?" : ""}: ${type}`

    deepStrictEqual(
      {
        members: members.map(toLine),
        unions: unions.map(branches =>
          branches.map(branch => branch.map(toLine))
        ),
      },
      {
        members: ["tone?: Tone"],
        unions: [[['size?: "md" | "lg"'], ['size: "inline"']]],
      }
    )
  })

  void test("given [Omit of a named type, then an object] should [list its members but the omitted keys, then the object's]", () => {
    const source = [
      "type Base = {",
      "  size?: string",
      "  type?: string",
      "  mode?: string",
      "  isOpen: boolean",
      "}",
      "",
      'type Props = Omit<Base, "type" | "mode"> & {',
      "  label: string",
      "}",
    ].join("\n")

    deepStrictEqual(
      getContract(source, "Props").members.map(({ name }) => name),
      ["size", "isOpen", "label"]
    )
  })

  void test("given [Partial of an Omit of a named type] should [list the kept members, each optional]", () => {
    const source = [
      "type Base = {",
      "  size: string",
      "  isOpen: boolean",
      "}",
      "",
      'type Props = Partial<Omit<Base, "size">>',
    ].join("\n")

    deepStrictEqual(
      getContract(source, "Props").members.map(
        ({ name, isOptional }) => `${name}${isOptional ? "?" : ""}`
      ),
      ["isOpen?"]
    )
  })

  void test("given [Pick of a named type] should [list only the picked keys]", () => {
    const source = [
      "type Base = {",
      "  size?: string",
      "  type?: string",
      "  isOpen: boolean",
      "}",
      "",
      'type Props = Pick<Base, "isOpen">',
    ].join("\n")

    deepStrictEqual(
      getContract(source, "Props").members.map(({ name }) => name),
      ["isOpen"]
    )
  })

  void test("given [a union of literals or a function] should [give its definition on one line, and its comment]", () => {
    const source = [
      "/** The scale */",
      "type Size =",
      '  | "md"',
      '  | "lg"',
      "",
      "type Callback<T> = (",
      "  value: T",
      ") => void",
      "",
      "type Box = { side: number }",
    ].join("\n")

    deepStrictEqual(
      ["Size", "Callback", "Box"].map(name => {
        const { definition, comment } = getContract(source, name)

        return { definition, comment }
      }),
      [
        { definition: '"md" | "lg"', comment: ["The scale"] },
        { definition: "(value: T) => void", comment: [] },
        { definition: undefined, comment: [] },
      ]
    )
  })

  void test("given [a type the source imports] should [find it in the other file]", () => {
    strictEqual(
      findContract(ENTRY_SOURCE, "Shortcut", {
        resolveImport: () => TYPES_SOURCE,
      })?.members[0]?.name,
      "label"
    )
  })
})

void describe("docs/site/src/utils/ts-parse :: findContract :: edge", () => {
  void test("given [an imported type, and no way to read imports] should [give undefined]", () => {
    strictEqual(findContract(ENTRY_SOURCE, "Shortcut"), undefined)
  })
  void test("given [a name no type has] should [give undefined]", () => {
    strictEqual(findContract(HOOK_SOURCE, "UseOtherProps"), undefined)
  })
})
