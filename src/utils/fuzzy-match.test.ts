import { deepStrictEqual, ok, strictEqual } from "node:assert"
import { describe, test } from "node:test"

import { fuzzyMatch } from "./fuzzy-match.js"
import type { FuzzyMatch } from "./fuzzy-match.js"

/** The page names of the docs sandbox, in its order */
const SANDBOX_PAGES = [
  "Home",
  "Grid",
  "Type",
  "Prose",
  "Octicons",
  "Box",
  "Button",
  "Callout",
  "Checkbox",
  "CodeBlock",
  "ColorSchemeSwitch",
  "Dialog",
  "Disclosure",
  "GridBlock",
  "Heading",
  "Input",
  "Label",
  "Radio",
  "Select",
  "Sidebar",
  "Table",
  "Tag",
  "Textarea",
  "Tree",
  "TriStateSwitch",
]

const findScore = (query: string, text: string): number => {
  const match = fuzzyMatch(query, text)

  ok(match, `"${query}" should match "${text}"`)

  return match.score
}

const rank = (query: string, texts: readonly string[]): string[] =>
  texts
    .map(text => ({ text, match: fuzzyMatch(query, text) }))
    .filter(
      (entry): entry is { text: string; match: FuzzyMatch } =>
        entry.match !== undefined
    )
    .toSorted((a, b) => b.match.score - a.match.score)
    .map(entry => entry.text)

void describe("utils/fuzzy-match :: fuzzyMatch :: valid", () => {
  void test("given [query letters in order in the text] should [return the index of each letter]", () => {
    deepStrictEqual(fuzzyMatch("cb", "CodeBlock")?.indexes, [0, 4])
  })

  void test("given [a query in another case than the text] should [match it]", () => {
    deepStrictEqual(fuzzyMatch("CODE", "codeblock")?.indexes, [0, 1, 2, 3])
  })

  void test("given [a letter both early and on a camelCase hump] should [pick the humps]", () => {
    deepStrictEqual(fuzzyMatch("cb", "CheckboxCodeBlock")?.indexes, [8, 12])
  })

  void test("given [consecutive letters] should [score higher than letters with a gap]", () => {
    ok(findScore("ab", "abx") > findScore("ab", "axb"))
  })

  void test("given [a longer gap] should [score lower than a shorter gap]", () => {
    ok(findScore("ab", "axbxx") > findScore("ab", "axxxb"))
  })

  void test("given [a letter at the start of the text] should [score higher than one inside a word]", () => {
    ok(findScore("b", "bxx") > findScore("b", "xxb"))
  })

  void test("given [a letter after a space, -, _, / or .] should [score higher than one inside a word]", () => {
    const insideScore = findScore("b", "axb")

    for (const separator of [" ", "-", "_", "/", "."]) {
      ok(findScore("b", `a${separator}b`) > insideScore, separator)
    }
  })

  void test("given [a letter on a camelCase hump] should [score higher than one inside a word]", () => {
    ok(findScore("b", "aB") > findScore("b", "ab"))
  })

  void test("given [an upper case letter after another] should [score as one inside a word]", () => {
    strictEqual(findScore("b", "AB"), findScore("b", "ab"))
  })

  void test("given [the same placement in a shorter text] should [score higher]", () => {
    ok(findScore("ab", "ab") > findScore("ab", "abc"))
  })

  void test("given [cb and the sandbox pages] should [rank CodeBlock above Checkbox]", () => {
    deepStrictEqual(rank("cb", SANDBOX_PAGES), ["CodeBlock", "Checkbox"])
  })

  void test("given [chk and the sandbox pages] should [rank Checkbox first]", () => {
    strictEqual(rank("chk", SANDBOX_PAGES)[0], "Checkbox")
  })
})

void describe("utils/fuzzy-match :: fuzzyMatch :: edge", () => {
  void test("given [an empty query] should [match with score 0 and no indexes]", () => {
    deepStrictEqual(fuzzyMatch("", "CodeBlock"), { score: 0, indexes: [] })
  })

  void test("given [an empty query and an empty text] should [match with score 0 and no indexes]", () => {
    deepStrictEqual(fuzzyMatch("", ""), { score: 0, indexes: [] })
  })

  void test("given [a query equal to the text] should [return every index]", () => {
    deepStrictEqual(fuzzyMatch("Tag", "Tag")?.indexes, [0, 1, 2])
  })

  void test("given [a repeated letter] should [match each on its own index]", () => {
    deepStrictEqual(fuzzyMatch("oo", "Octicons")?.indexes, [0, 5])
  })
})

void describe("utils/fuzzy-match :: fuzzyMatch :: invalid", () => {
  void test("given [a letter missing from the text] should [return undefined]", () => {
    strictEqual(fuzzyMatch("xz", "CodeBlock"), undefined)
  })

  void test("given [letters out of order] should [return undefined]", () => {
    strictEqual(fuzzyMatch("kc", "Clock"), undefined)
  })

  void test("given [a query longer than the text] should [return undefined]", () => {
    strictEqual(fuzzyMatch("tags", "Tag"), undefined)
  })

  void test("given [an empty text] should [return undefined]", () => {
    strictEqual(fuzzyMatch("a", ""), undefined)
  })
})
