import { strictEqual } from "node:assert"
import { afterEach, describe, test } from "node:test"
import { cleanup, renderHook } from "@testing-library/react"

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

// node:test has no global afterEach for @testing-library to hook into
afterEach(cleanup)

void describe("hooks/deep-memo :: useDeepMemo :: valid", () => {
  void test("given [the first render] should [call fn once]", () => {
    const { fn, getCount } = buildCountedFn()

    renderMemo({ fn, deps: [1, 2] })

    strictEqual(getCount(), 1)
  })

  void test("given [new deps equal to the earlier ones] should [return the earlier value, not call fn]", () => {
    const { fn, getCount } = buildCountedFn()
    const { result, rerender } = renderMemo({ fn, deps: [1, 2] })
    const first = result.current

    rerender({ fn, deps: [1, 2] })
    rerender({ fn, deps: [1, 2] })

    strictEqual(result.current, first)
    strictEqual(getCount(), 1)
  })

  void test("given [changed deps] should [call fn and return its new value]", () => {
    const { fn, getCount } = buildCountedFn()
    const { result, rerender } = renderMemo({ fn, deps: [1, 2] })
    const first = result.current

    rerender({ fn, deps: [1, 3] })

    strictEqual(result.current === first, false)
    strictEqual(getCount(), 2)
  })

  void test("given [changed deps, then the same changed deps again] should [keep the value of the change]", () => {
    const { fn, getCount } = buildCountedFn()
    const { result, rerender } = renderMemo({ fn, deps: [1] })

    rerender({ fn, deps: [2] })
    const changed = result.current
    rerender({ fn, deps: [2] })

    strictEqual(result.current, changed)
    strictEqual(getCount(), 2)
  })

  void test("given [changed deps, then the first deps again] should [call fn again, as useMemo keeps one value]", () => {
    const { fn, getCount } = buildCountedFn()
    const { result, rerender } = renderMemo({ fn, deps: [1] })
    const first = result.current

    rerender({ fn, deps: [2] })
    rerender({ fn, deps: [1] })

    strictEqual(result.current === first, false)
    strictEqual(getCount(), 3)
  })
})

void describe("hooks/deep-memo :: useDeepMemo :: edge", () => {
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
