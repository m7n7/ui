import { deepStrictEqual } from "node:assert"
import { describe, test } from "node:test"

import { remarkH3Ids } from "./remark-h3-ids.ts"
import type { MarkdownNode } from "./remark-h3-ids.ts"

const heading = (depth: number, text: string): MarkdownNode => ({
  type: "heading",
  depth,
  children: [{ type: "text", value: text }],
})

/** Each heading's id, after the plugin ran on a page of them */
const toIds = (nodes: MarkdownNode[]): (string | undefined)[] => {
  const tree: MarkdownNode = { type: "root", children: nodes }
  remarkH3Ids()(tree)

  return nodes.map(node => {
    const id = node.data?.hProperties?.["id"]

    return typeof id === "string" ? id : undefined
  })
}

void describe("docs/site/.webpack/remark-h3-ids :: remarkH3Ids :: valid", () => {
  void test("given [a ### under a ##] should [give it the ##'s slug, then its own]", () => {
    deepStrictEqual(
      toIds([heading(2, "State"), heading(3, "A saved session")]),
      [undefined, "state-a-saved-session"]
    )
  })

  void test("given [two ### of one name under two ##] should [give each its own id]", () => {
    deepStrictEqual(
      toIds([
        heading(2, "Roles"),
        heading(3, "Roles"),
        heading(2, "Tones"),
        heading(3, "Roles"),
      ]),
      [undefined, "roles-roles", undefined, "tones-roles"]
    )
  })
})

void describe("docs/site/.webpack/remark-h3-ids :: remarkH3Ids :: edge", () => {
  void test("given [a ### with inline code] should [read the code's text]", () => {
    const h3: MarkdownNode = {
      type: "heading",
      depth: 3,
      children: [
        { type: "inlineCode", value: "size" },
        { type: "text", value: " values" },
      ],
    }

    deepStrictEqual(toIds([heading(2, "Props"), h3]), [
      undefined,
      "props-size-values",
    ])
  })

  void test("given [a ## and a ### inside a JSX element] should [give the ### its id]", () => {
    const h3 = heading(3, "A plain h3")
    const tree: MarkdownNode = {
      type: "root",
      children: [
        { type: "mdxJsxFlowElement", children: [heading(2, "A plain h2"), h3] },
      ],
    }
    remarkH3Ids()(tree)

    deepStrictEqual(h3.data?.hProperties?.["id"], "a-plain-h2-a-plain-h3")
  })

  void test("given [a ### above every ##] should [give it its own slug alone]", () => {
    deepStrictEqual(toIds([heading(3, "Intro")]), ["intro"])
  })
})
