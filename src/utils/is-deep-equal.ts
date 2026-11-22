/*
 * Ported from fast-deep-equal 3.1.3, its ES6 and React build, to TypeScript
 * https://github.com/epoberezkin/fast-deep-equal
 * MIT License, Copyright (c) 2017 Evgeny Poberezkin
 */

type IndexedView = ArrayLike<unknown>

type Stringable = { toString: () => string }

/**
 * Check two values for deep equality: arrays and typed arrays by items, `Map`
 * by entries, `Set` by keys, `RegExp` by source and flags, a `Date` or any
 * object with its own `valueOf` or `toString` by that result, other objects by
 * own enumerable keys. Objects of different constructors are never equal. A
 * React element skips its `_owner`, which is circular.
 *
 * @example
 * ```ts
 * isDeepEqual({ a: [1, 2] }, { a: [1, 2] })
 * // => true
 * isDeepEqual(new Date(0), new Date(1))
 * // => false
 * ```
 */
const isDeepEqual = (left: unknown, right: unknown): boolean => {
  if (left === right) {
    return true
  }

  if (
    typeof left !== "object" ||
    typeof right !== "object" ||
    left === null ||
    right === null
  ) {
    // Both NaN, the one value not equal to itself
    return left !== left && right !== right
  }

  if (left.constructor !== right.constructor) {
    return false
  }

  if (Array.isArray(left)) {
    const items = right as unknown[]

    return (
      left.length === items.length &&
      left.every((item, index) => isDeepEqual(item, items[index]))
    )
  }

  if (left instanceof Map && right instanceof Map) {
    if (left.size !== right.size) {
      return false
    }

    for (const key of left.keys()) {
      if (!right.has(key)) {
        return false
      }
    }

    for (const [key, item] of left) {
      if (!isDeepEqual(item, right.get(key))) {
        return false
      }
    }

    return true
  }

  if (left instanceof Set && right instanceof Set) {
    return left.size === right.size && [...left].every(item => right.has(item))
  }

  if (ArrayBuffer.isView(left) && ArrayBuffer.isView(right)) {
    const leftView = left as unknown as IndexedView
    const rightView = right as unknown as IndexedView

    if (leftView.length !== rightView.length) {
      return false
    }

    for (let index = 0; index < leftView.length; index++) {
      if (leftView[index] !== rightView[index]) {
        return false
      }
    }

    return true
  }

  if (left instanceof RegExp && right instanceof RegExp) {
    return left.source === right.source && left.flags === right.flags
  }

  // A null-prototype object has neither `valueOf` nor `toString`: it falls
  // through to the keys. fast-deep-equal 3.1.3 throws a TypeError here
  if (
    typeof left.valueOf === "function" &&
    left.valueOf !== Object.prototype.valueOf
  ) {
    return left.valueOf() === right.valueOf()
  }

  // An own `toString` stringifies the object, not the `[object Object]` default
  if (
    typeof left.toString === "function" &&
    left.toString !== Object.prototype.toString
  ) {
    return (left as Stringable).toString() === (right as Stringable).toString()
  }

  const keys = Object.keys(left)

  if (keys.length !== Object.keys(right).length) {
    return false
  }

  const leftRecord = left as Record<string, unknown>
  const rightRecord = right as Record<string, unknown>
  const isReactElement = "$$typeof" in left

  return keys.every(
    key =>
      Object.hasOwn(right, key) &&
      // A React element's owner is circular, and not part of what it renders
      ((key === "_owner" && isReactElement) ||
        isDeepEqual(leftRecord[key], rightRecord[key]))
  )
}

export { isDeepEqual }
