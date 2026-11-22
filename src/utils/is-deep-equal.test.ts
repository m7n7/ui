import { strictEqual } from "node:assert"
import { describe, test } from "node:test"
import { createElement } from "react"

import { isDeepEqual } from "./is-deep-equal.js"

void describe("utils/is-deep-equal :: isDeepEqual :: valid", () => {
  void test("given [two equal primitives] should [return true]", () => {
    strictEqual(isDeepEqual(1, 1), true)
    strictEqual(isDeepEqual("a", "a"), true)
    strictEqual(isDeepEqual(true, true), true)
    strictEqual(isDeepEqual(null, null), true)
    strictEqual(isDeepEqual(undefined, undefined), true)
  })

  void test("given [two different primitives] should [return false]", () => {
    strictEqual(isDeepEqual(1, 2), false)
    strictEqual(isDeepEqual("a", "b"), false)
    strictEqual(isDeepEqual(true, false), false)
  })

  void test("given [two values of different types] should [return false]", () => {
    strictEqual(isDeepEqual(1, "1"), false)
    strictEqual(isDeepEqual(0, false), false)
    strictEqual(isDeepEqual(null, undefined), false)
    strictEqual(isDeepEqual({}, []), false)
  })

  void test("given [two NaN] should [return true]", () => {
    strictEqual(isDeepEqual(NaN, NaN), true)
  })

  void test("given [NaN and a number] should [return false]", () => {
    strictEqual(isDeepEqual(NaN, 1), false)
    strictEqual(isDeepEqual(1, NaN), false)
  })

  void test("given [null and an object] should [return false]", () => {
    strictEqual(isDeepEqual(null, {}), false)
    strictEqual(isDeepEqual({}, null), false)
  })

  void test("given [equal nested arrays] should [return true]", () => {
    strictEqual(isDeepEqual([1, [2, [3]]], [1, [2, [3]]]), true)
  })

  void test("given [arrays with a different nested item] should [return false]", () => {
    strictEqual(isDeepEqual([1, [2, [3]]], [1, [2, [4]]]), false)
  })

  void test("given [arrays with the same items in another order] should [return false]", () => {
    strictEqual(isDeepEqual([1, 2], [2, 1]), false)
  })

  void test("given [equal nested plain objects] should [return true]", () => {
    strictEqual(
      isDeepEqual({ a: { b: [1, { c: 2 }] } }, { a: { b: [1, { c: 2 }] } }),
      true
    )
  })

  void test("given [plain objects with a different nested value] should [return false]", () => {
    strictEqual(isDeepEqual({ a: { b: 1 } }, { a: { b: 2 } }), false)
  })

  void test("given [plain objects with the same keys in another order] should [return true]", () => {
    strictEqual(isDeepEqual({ a: 1, b: 2 }, { b: 2, a: 1 }), true)
  })

  void test("given [equal Maps] should [return true]", () => {
    strictEqual(
      isDeepEqual(
        new Map([
          ["a", 1],
          ["b", 2],
        ]),
        new Map([
          ["b", 2],
          ["a", 1],
        ])
      ),
      true
    )
  })

  void test("given [Maps with a different key] should [return false]", () => {
    strictEqual(isDeepEqual(new Map([["a", 1]]), new Map([["b", 1]])), false)
  })

  void test("given [Maps with a different value] should [return false]", () => {
    strictEqual(isDeepEqual(new Map([["a", 1]]), new Map([["a", 2]])), false)
  })

  void test("given [Maps with equal nested values] should [return true]", () => {
    strictEqual(
      isDeepEqual(new Map([["a", { b: [1] }]]), new Map([["a", { b: [1] }]])),
      true
    )
  })

  void test("given [Maps with a different nested value] should [return false]", () => {
    strictEqual(
      isDeepEqual(new Map([["a", { b: [1] }]]), new Map([["a", { b: [2] }]])),
      false
    )
  })

  void test("given [Maps of different sizes] should [return false]", () => {
    strictEqual(
      isDeepEqual(
        new Map([["a", 1]]),
        new Map([
          ["a", 1],
          ["b", 2],
        ])
      ),
      false
    )
  })

  void test("given [equal Sets] should [return true]", () => {
    strictEqual(isDeepEqual(new Set([1, 2, 3]), new Set([3, 2, 1])), true)
  })

  void test("given [Sets with a different item] should [return false]", () => {
    strictEqual(isDeepEqual(new Set([1, 2]), new Set([1, 3])), false)
  })

  void test("given [Sets of different sizes] should [return false]", () => {
    strictEqual(isDeepEqual(new Set([1]), new Set([1, 2])), false)
  })

  void test("given [equal typed arrays] should [return true]", () => {
    strictEqual(
      isDeepEqual(new Uint8Array([1, 2]), new Uint8Array([1, 2])),
      true
    )
    strictEqual(
      isDeepEqual(new Float64Array([1.5]), new Float64Array([1.5])),
      true
    )
  })

  void test("given [typed arrays with a different item] should [return false]", () => {
    strictEqual(
      isDeepEqual(new Uint8Array([1, 2]), new Uint8Array([1, 3])),
      false
    )
  })

  void test("given [typed arrays of different lengths] should [return false]", () => {
    strictEqual(isDeepEqual(new Uint8Array([1]), new Uint8Array([1, 2])), false)
  })

  void test("given [typed arrays of different types] should [return false]", () => {
    strictEqual(isDeepEqual(new Uint8Array([1]), new Int8Array([1])), false)
  })

  void test("given [equal RegExp] should [return true]", () => {
    strictEqual(isDeepEqual(/a+/gi, /a+/gi), true)
  })

  void test("given [RegExp with a different source] should [return false]", () => {
    strictEqual(isDeepEqual(/a/g, /b/g), false)
  })

  void test("given [RegExp with different flags] should [return false]", () => {
    strictEqual(isDeepEqual(/a/g, /a/i), false)
  })

  void test("given [Dates of the same time] should [return true]", () => {
    strictEqual(isDeepEqual(new Date(0), new Date(0)), true)
  })

  void test("given [Dates of different times] should [return false]", () => {
    strictEqual(isDeepEqual(new Date(0), new Date(1)), false)
  })

  void test("given [objects with an equal own valueOf result] should [return true]", () => {
    strictEqual(
      isDeepEqual({ valueOf: () => 1, a: 1 }, { valueOf: () => 1, a: 2 }),
      true
    )
  })

  void test("given [objects with a different own valueOf result] should [return false]", () => {
    strictEqual(isDeepEqual({ valueOf: () => 1 }, { valueOf: () => 2 }), false)
  })

  void test("given [objects with an equal own toString result] should [return true]", () => {
    strictEqual(
      isDeepEqual({ toString: () => "x", a: 1 }, { toString: () => "x", a: 2 }),
      true
    )
  })

  void test("given [objects with a different own toString result] should [return false]", () => {
    strictEqual(
      isDeepEqual({ toString: () => "x" }, { toString: () => "y" }),
      false
    )
  })

  void test("given [the same function reference] should [return true]", () => {
    const fn = () => 1

    strictEqual(isDeepEqual(fn, fn), true)
  })

  void test("given [two equal but distinct functions] should [return false]", () => {
    strictEqual(
      isDeepEqual(
        () => 1,
        () => 1
      ),
      false
    )
  })

  void test("given [equal React elements] should [return true]", () => {
    strictEqual(
      isDeepEqual(
        createElement("p", { className: "a" }, "text"),
        createElement("p", { className: "a" }, "text")
      ),
      true
    )
  })

  void test("given [React elements with different props] should [return false]", () => {
    strictEqual(
      isDeepEqual(
        createElement("p", { className: "a" }),
        createElement("p", { className: "b" })
      ),
      false
    )
  })

  void test("given [deep-equal React elements with different _owner] should [return true]", () => {
    const left = { ...createElement("p"), _owner: { name: "A" } }
    const right = { ...createElement("p"), _owner: { name: "B" } }

    strictEqual(isDeepEqual(left, right), true)
  })

  void test("given [React elements with different _owner and different props] should [return false]", () => {
    const left = { ...createElement("p", { id: "a" }), _owner: { name: "A" } }
    const right = { ...createElement("p", { id: "b" }), _owner: { name: "B" } }

    strictEqual(isDeepEqual(left, right), false)
  })
})

void describe("utils/is-deep-equal :: isDeepEqual :: edge", () => {
  void test("given [empty arrays] should [return true]", () => {
    strictEqual(isDeepEqual([], []), true)
  })

  void test("given [empty objects] should [return true]", () => {
    strictEqual(isDeepEqual({}, {}), true)
  })

  void test("given [arrays of different lengths] should [return false]", () => {
    strictEqual(isDeepEqual([1], [1, 2]), false)
    strictEqual(isDeepEqual([1, 2], [1]), false)
  })

  void test("given [a sparse array and a dense array] should [compare by index]", () => {
    strictEqual(isDeepEqual([1, , 3], [1, undefined, 3]), true)
  })

  void test("given [a missing key and a key with undefined] should [return false]", () => {
    strictEqual(isDeepEqual({ a: 1, b: undefined }, { a: 1, c: 3 }), false)
    strictEqual(isDeepEqual({ a: 1 }, { a: 1, b: undefined }), false)
    strictEqual(isDeepEqual({ a: 1, b: undefined }, { a: 1 }), false)
  })

  void test("given [objects with the same key count and different keys] should [return false]", () => {
    strictEqual(isDeepEqual({ a: undefined }, { b: undefined }), false)
  })

  void test("given [an array and an array-like object] should [return false]", () => {
    strictEqual(isDeepEqual([1], { 0: 1, length: 1 }), false)
    strictEqual(isDeepEqual({ 0: 1, length: 1 }, [1]), false)
  })

  void test("given [a plain object and an object without a prototype] should [return false]", () => {
    strictEqual(isDeepEqual({}, Object.create(null)), false)
    strictEqual(isDeepEqual(Object.create(null), {}), false)
  })

  void test("given [two objects without a prototype] should [return true]", () => {
    strictEqual(
      isDeepEqual(
        Object.assign(Object.create(null), { a: 1 }),
        Object.assign(Object.create(null), { a: 1 })
      ),
      true
    )
  })

  void test("given [instances of different classes with equal fields] should [return false]", () => {
    class A {
      value = 1
    }
    class B {
      value = 1
    }

    strictEqual(isDeepEqual(new A(), new B()), false)
  })

  void test("given [instances of the same class with equal fields] should [return true]", () => {
    class A {
      value = 1
    }

    strictEqual(isDeepEqual(new A(), new A()), true)
  })

  void test("given [a Map and a Set] should [return false]", () => {
    strictEqual(isDeepEqual(new Map(), new Set()), false)
  })

  void test("given [an empty Map and an empty Set of the same shape] should [return true for each]", () => {
    strictEqual(isDeepEqual(new Map(), new Map()), true)
    strictEqual(isDeepEqual(new Set(), new Set()), true)
  })

  void test("given [a Date and a plain object] should [return false]", () => {
    strictEqual(isDeepEqual(new Date(0), {}), false)
  })

  void test("given [a RegExp and a plain object] should [return false]", () => {
    strictEqual(isDeepEqual(/a/, {}), false)
  })

  void test("given [a Date and a RegExp] should [return false]", () => {
    strictEqual(isDeepEqual(new Date(0), /a/), false)
  })

  void test("given [two invalid Dates] should [return false]", () => {
    // NaN valueOf, and NaN !== NaN
    strictEqual(isDeepEqual(new Date(NaN), new Date(NaN)), false)
  })

  void test("given [object wrappers of equal primitives] should [return true]", () => {
    strictEqual(isDeepEqual(new Object(1), new Object(1)), true)

    strictEqual(isDeepEqual(new Object("a"), new Object("b")), false)
  })

  void test("given [an object with a $$typeof key and a different _owner] should [skip _owner]", () => {
    strictEqual(
      isDeepEqual(
        { $$typeof: 1, _owner: { a: 1 } },
        { $$typeof: 1, _owner: { a: 2 } }
      ),
      true
    )
  })

  void test("given [a plain object with a different _owner] should [compare _owner]", () => {
    strictEqual(isDeepEqual({ _owner: { a: 1 } }, { _owner: { a: 2 } }), false)
  })
})

void describe("utils/is-deep-equal :: isDeepEqual :: invalid", () => {
  void test("given [a number and an object] should [return false]", () => {
    strictEqual(isDeepEqual(1, {}), false)
    strictEqual(isDeepEqual({}, 1), false)
  })

  void test("given [a function and an object] should [return false]", () => {
    strictEqual(
      isDeepEqual(() => 1, {}),
      false
    )
  })

  void test("given [a Symbol and the same description] should [return false]", () => {
    strictEqual(isDeepEqual(Symbol("a"), Symbol("a")), false)
  })

  void test("given [a string and a String object] should [return false]", () => {
    strictEqual(isDeepEqual("a", new Object("a")), false)
  })

  void test("given [two NaN inside objects with a different sibling] should [return false]", () => {
    strictEqual(isDeepEqual({ a: NaN, b: 1 }, { a: NaN, b: 2 }), false)
  })
})
