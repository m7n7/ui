import { strictEqual } from "node:assert"
import { describe, test } from "node:test"

import { toEasedProgress } from "./ease.js"

void describe("src/utils/ease :: toEasedProgress :: valid", () => {
  void test("given [half the duration] should [return 0.875, eased out]", () => {
    strictEqual(toEasedProgress({ startedAt: 0, duration: 200 }, 100), 0.875)
  })

  void test("given [the start] should [return 0]", () => {
    strictEqual(toEasedProgress({ startedAt: 50, duration: 200 }, 50), 0)
  })

  void test("given [the end] should [return 1]", () => {
    strictEqual(toEasedProgress({ startedAt: 50, duration: 200 }, 250), 1)
  })
})

void describe("src/utils/ease :: toEasedProgress :: edge", () => {
  void test("given [a time before the start] should [return 0]", () => {
    strictEqual(toEasedProgress({ startedAt: 100, duration: 200 }, 96), 0)
  })

  void test("given [a time after the end] should [return 1]", () => {
    strictEqual(toEasedProgress({ startedAt: 0, duration: 200 }, 900), 1)
  })

  void test("given [a duration of 0] should [return 1]", () => {
    strictEqual(toEasedProgress({ startedAt: 0, duration: 0 }, 0), 1)
  })
})
