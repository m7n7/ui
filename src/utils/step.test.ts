import { strictEqual } from "node:assert"
import { describe, test } from "node:test"

import {
  clamp,
  findSnapTarget,
  isOnStep,
  lerp,
  lerpAngle,
  normalizeAngle,
  toAngleDelta,
  toNearestStep,
} from "./step.js"

void describe("src/utils/step :: clamp :: valid", () => {
  void test("given [a value above the range] should [return the max]", () => {
    strictEqual(clamp(2.4, { min: 0.5, max: 2 }), 2)
  })

  void test("given [a value below the range] should [return the min]", () => {
    strictEqual(clamp(0.1, { min: 0.5, max: 2 }), 0.5)
  })

  void test("given [a value inside the range] should [return it]", () => {
    strictEqual(clamp(1.2, { min: 0.5, max: 2 }), 1.2)
  })
})

void describe("src/utils/step :: toNearestStep :: valid", () => {
  void test("given [a value near a step] should [return the step]", () => {
    strictEqual(toNearestStep(43, 15), 45)
  })
})

void describe("src/utils/step :: toNearestStep :: edge", () => {
  void test("given [a decimal step] should [not drift]", () => {
    strictEqual(toNearestStep(0.29, 0.1), 0.3)
  })
})

void describe("src/utils/step :: isOnStep :: valid", () => {
  void test("given [a multiple of the step] should [return true]", () => {
    strictEqual(isOnStep(90, 45), true)
  })

  void test("given [a value between steps] should [return false]", () => {
    strictEqual(isOnStep(80, 45), false)
  })
})

void describe("src/utils/step :: findSnapTarget :: valid", () => {
  void test("given [a value within the pull] should [return the step]", () => {
    strictEqual(findSnapTarget(43, { step: 45, pull: 5 }), 45)
  })

  void test("given [a value beyond the pull] should [return undefined]", () => {
    strictEqual(findSnapTarget(30, { step: 45, pull: 5 }), undefined)
  })
})

void describe("src/utils/step :: findSnapTarget :: edge", () => {
  void test("given [a value on the step] should [return undefined]", () => {
    strictEqual(findSnapTarget(45, { step: 45, pull: 5 }), undefined)
  })
})

void describe("src/utils/step :: normalizeAngle :: valid", () => {
  void test("given [a negative angle] should [return it within 0 to 360]", () => {
    strictEqual(normalizeAngle(-45), 315)
  })

  void test("given [an angle over 360] should [return it within 0 to 360]", () => {
    strictEqual(normalizeAngle(370), 10)
  })
})

void describe("src/utils/step :: toAngleDelta :: valid", () => {
  void test("given [two angles across 0] should [return the short turn]", () => {
    strictEqual(toAngleDelta(350, 10), 20)
  })

  void test("given [a turn back across 0] should [return a negative turn]", () => {
    strictEqual(toAngleDelta(10, 350), -20)
  })
})

void describe("src/utils/step :: lerp :: valid", () => {
  void test("given [a quarter of the way] should [return the value there]", () => {
    strictEqual(lerp(1, 2, 0.25), 1.25)
  })
})

void describe("src/utils/step :: lerpAngle :: valid", () => {
  void test("given [half of a turn across 0] should [turn the short way]", () => {
    strictEqual(lerpAngle(350, 10, 0.5), 0)
  })
})
