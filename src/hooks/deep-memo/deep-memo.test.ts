import { strictEqual } from "node:assert"
import { describe, test } from "node:test"
import { renderHook } from "@testing-library/react"

import { useDeepMemo } from "./deep-memo.js"

// One dep, an array, new on each render. The tests check the hook's memo, not
// the deep comparison, which the tests of `isDeepEqual` in @asd14/m cover
type Deps = number[]

type MemoProps = {
  fn: () => object
  deps: Deps
}

const renderMemo = (initialProps: MemoProps) =>
  renderHook(({ fn, deps }: MemoProps) => useDeepMemo(fn, [deps]), {
    initialProps,
  })

/**
 * Build a `fn` that counts its calls and returns a new object on each one
 */
const buildCountedFn = () => {
  let count = 0

  return {
    fn: () => {
      count += 1

      return {}
    },
    getCount: () => count,
  }
}

void describe("src/hooks/deep-memo/deep-memo :: useDeepMemo :: valid", () => {
  void test("given [new deps equal to the earlier ones] should [return the earlier value, not call fn]", () => {
    const { fn, getCount } = buildCountedFn()
    const { result, rerender } = renderMemo({ fn, deps: [1, 2] })
    const first = result.current

    rerender({ fn, deps: [1, 2] })
    rerender({ fn, deps: [1, 2] })

    strictEqual(result.current, first)
    strictEqual(getCount(), 1)
  })

  void test("given [deps [1], then [2], [2] and [1] again] should [call fn on each change only, as useMemo keeps one value]", () => {
    const { fn, getCount } = buildCountedFn()
    const { result, rerender } = renderMemo({ fn, deps: [1] })
    const first = result.current

    rerender({ fn, deps: [2] })
    const changed = result.current

    strictEqual(changed === first, false, "[2] returns a new value")
    strictEqual(getCount(), 2)

    rerender({ fn, deps: [2] })

    strictEqual(result.current, changed, "[2] again keeps the value")
    strictEqual(getCount(), 2)

    rerender({ fn, deps: [1] })

    strictEqual(result.current === first, false, "[1] again calls fn again")
    strictEqual(getCount(), 3)
  })
})

void describe("src/hooks/deep-memo/deep-memo :: useDeepMemo :: edge", () => {
  void test("given [a new fn and equal deps] should [return the earlier value, not call the new fn]", () => {
    const firstFn = buildCountedFn()
    const secondFn = buildCountedFn()
    const { result, rerender } = renderMemo({ fn: firstFn.fn, deps: [1] })
    const first = result.current

    rerender({ fn: secondFn.fn, deps: [1] })

    strictEqual(result.current, first)
    strictEqual(firstFn.getCount(), 1)
    strictEqual(secondFn.getCount(), 0)
  })

  void test("given [a new fn and changed deps] should [call the new fn]", () => {
    const firstFn = buildCountedFn()
    const secondFn = buildCountedFn()
    const { rerender } = renderMemo({ fn: firstFn.fn, deps: [1] })

    rerender({ fn: secondFn.fn, deps: [2] })

    strictEqual(firstFn.getCount(), 1)
    strictEqual(secondFn.getCount(), 1)
  })
})
