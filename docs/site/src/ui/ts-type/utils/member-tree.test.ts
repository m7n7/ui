import { deepStrictEqual } from "node:assert"
import { describe, test } from "node:test"

import { toMemberTree } from "./member-tree.ts"
import type { TreeNode } from "./member-tree.ts"
import { findContract, getContract } from "../../../utils/ts-parse.ts"

const SOURCE = [
  "type Delta = {",
  "  dx: number",
  "}",
  "",
  "type Props = {",
  "  onMove: (delta: Delta, event: PointerEvent) => void",
  "  onEnd?: (delta: Delta) => void",
  "  last: Delta",
  "  self: Props",
  "}",
].join("\n")

const findType = (source: string, name: string) => findContract(source, name)

/**
 * Each node's id, its links, then its nested nodes, as one flat list. A union
 * prints `one of`, then `or` before each later branch
 */
const toOutline = (nodes: TreeNode[]): string[] =>
  nodes.flatMap(node =>
    node.kind === "union"
      ? node.branches.flatMap((branch, index) => [
          index === 0 ? "one of" : "or",
          ...toOutline(branch),
        ])
      : [
          `${node.id}${node.links.map(link => ` -> ${link.id}`).join("")}`,
          ...toOutline(node.members),
          ...node.parameters.flatMap(parameter => [
            parameter.id,
            ...toOutline(parameter.members),
          ]),
        ]
  )

void describe("docs/site/src/ui/ts-type/utils/member-tree :: toMemberTree :: valid", () => {
  void test("given [a type used twice] should [nest it at its first use, and link to it after]", () => {
    deepStrictEqual(
      toOutline(
        toMemberTree(getContract(SOURCE, "Props"), { depth: 1, findType })
      ),
      [
        "Props-onMove",
        "Props-onMove-delta",
        "Delta-dx",
        "Props-onEnd -> Props-onMove-delta",
        "Props-last -> Props-onMove-delta",
        "Props-self",
      ]
    )
  })

  void test("given [a union of literals, in each of two members] should [open it in a popover on both, and nest nothing]", () => {
    const source = [
      "/** The scale */",
      'type Size = "md" | "lg"',
      "",
      "type Props = {",
      "  size?: Size",
      '  labelSize: Exclude<Size, "lg"> | "xl"',
      "}",
    ].join("\n")
    const nodes = toMemberTree(getContract(source, "Props"), {
      depth: 1,
      findType,
    })
    const size = { name: "Size", type: '"md" | "lg"', comment: ["The scale"] }

    deepStrictEqual(
      nodes.flatMap(node =>
        node.kind === "member"
          ? [
              {
                popovers: node.popovers,
                links: node.links,
                members: node.members,
              },
            ]
          : []
      ),
      [
        { popovers: [size], links: [], members: [] },
        { popovers: [size], links: [], members: [] },
      ]
    )
  })

  void test("given [a union of objects inside an &] should [list its branches after the members, a name in both with its own id]", () => {
    const source = [
      "type Props = { tone?: string } & (",
      "  | { size?: string }",
      "  | { size: string; isInline: boolean }",
      ")",
    ].join("\n")

    deepStrictEqual(
      toOutline(
        toMemberTree(getContract(source, "Props"), { depth: 1, findType })
      ),
      [
        "Props-tone",
        "one of",
        "Props-size",
        "or",
        "Props-size-2",
        "Props-isInline",
      ]
    )
  })
})

void describe("docs/site/src/ui/ts-type/utils/member-tree :: toMemberTree :: edge", () => {
  void test("given [a list of a type] should [nest the type]", () => {
    const source = [
      "type Cell = {",
      "  x: number",
      "}",
      "",
      "type Fn = (cells: readonly Cell[], rest?: Cell[]) => void",
    ].join("\n")

    deepStrictEqual(
      toOutline(
        toMemberTree(getContract(source, "Fn"), { depth: 1, findType })
      ),
      ["Fn-cells", "Cell-x", "Fn-rest -> Fn-cells"]
    )
  })

  void test("given [a list of a generic type] should [nest the type]", () => {
    const source = [
      "type Item<T extends string = string> = {",
      "  value: T",
      "}",
      "",
      "type Props<T extends string = string> = {",
      "  items: Item<T>[]",
      "}",
    ].join("\n")

    deepStrictEqual(
      toOutline(
        toMemberTree(getContract(source, "Props"), { depth: 1, findType })
      ),
      ["Props-items", "Item-value"]
    )
  })

  void test("given [Partial, Readonly or Required of a type] should [nest the type]", () => {
    const source = [
      "type Labels = {",
      "  copy: string",
      "}",
      "",
      "type Props = {",
      "  labels?: Partial<Labels>",
      "  fixed: Readonly<Labels>",
      "}",
    ].join("\n")

    deepStrictEqual(
      toOutline(
        toMemberTree(getContract(source, "Props"), { depth: 1, findType })
      ),
      ["Props-labels", "Labels-copy", "Props-fixed -> Props-labels"]
    )
  })

  void test("given [depth 0] should [nest nothing, and link nothing]", () => {
    deepStrictEqual(
      toOutline(
        toMemberTree(getContract(SOURCE, "Props"), { depth: 0, findType })
      ),
      ["Props-onMove", "Props-onEnd", "Props-last", "Props-self"]
    )
  })
})
