import { deepStrictEqual, strictEqual } from "node:assert"
import { afterEach, describe, test } from "node:test"
import { act, cleanup, renderHook } from "@testing-library/react"

import { useControlledState } from "./controlled-state.js"

type HookProps = {
  value?: number
  isControlled: boolean
  defaultValue: number
  onChange?: (value: number) => void
}

const renderControlledState = (initialProps: HookProps) =>
  renderHook(
    ({ value, isControlled, defaultValue, onChange }: HookProps) =>
      useControlledState(value, { isControlled, defaultValue, onChange }),
    { initialProps }
  )

/**
 * Build an `onChange` that keeps each value it gets
 */
const buildOnChange = () => {
  const calls: number[] = []

  return {
    onChange: (value: number) => {
      calls.push(value)
    },
    calls,
  }
}

// node:test has no global afterEach for @testing-library to hook into
afterEach(cleanup)

void describe("hooks/controlled-state :: useControlledState :: valid", () => {
  void test("given [no parent value] should [start at defaultValue]", () => {
    const { result } = renderControlledState({
      isControlled: false,
      defaultValue: 3,
    })

    strictEqual(result.current[0], 3)
  })

  void test("given [no parent value, a set] should [hold the new value, call onChange]", () => {
    const { onChange, calls } = buildOnChange()
    const { result } = renderControlledState({
      isControlled: false,
      defaultValue: 0,
      onChange,
    })

    act(() => {
      result.current[1](5)
    })

    strictEqual(result.current[0], 5)
    deepStrictEqual(calls, [5])
  })

  void test("given [a parent value, a set] should [keep the parent's value, call onChange]", () => {
    const { onChange, calls } = buildOnChange()
    const { result } = renderControlledState({
      value: 1,
      isControlled: true,
      defaultValue: 0,
      onChange,
    })

    act(() => {
      result.current[1](5)
    })

    strictEqual(result.current[0], 1)
    deepStrictEqual(calls, [5])
  })

  void test("given [the parent renders a new value] should [return it]", () => {
    const { result, rerender } = renderControlledState({
      value: 1,
      isControlled: true,
      defaultValue: 0,
    })

    rerender({ value: 7, isControlled: true, defaultValue: 0 })

    strictEqual(result.current[0], 7)
  })

  void test("given [two updaters before a render, no parent value] should [apply both]", () => {
    const { onChange, calls } = buildOnChange()
    const { result } = renderControlledState({
      isControlled: false,
      defaultValue: 0,
      onChange,
    })

    act(() => {
      result.current[1](previous => previous + 1)
      result.current[1](previous => previous + 1)
    })

    strictEqual(result.current[0], 2)
    deepStrictEqual(calls, [1, 2])
  })

  void test("given [two updaters before the parent renders] should [build the second on the first]", () => {
    const { onChange, calls } = buildOnChange()
    const { result } = renderControlledState({
      value: 0,
      isControlled: true,
      defaultValue: 0,
      onChange,
    })

    act(() => {
      result.current[1](previous => previous + 1)
      result.current[1](previous => previous + 1)
    })

    deepStrictEqual(calls, [1, 2])
  })

  void test("given [a new onChange on a render] should [keep the setter, call the new onChange]", () => {
    const first = buildOnChange()
    const second = buildOnChange()
    const { result, rerender } = renderControlledState({
      isControlled: false,
      defaultValue: 0,
      onChange: first.onChange,
    })
    const [, setValue] = result.current

    rerender({
      isControlled: false,
      defaultValue: 0,
      onChange: second.onChange,
    })

    strictEqual(result.current[1], setValue)

    act(() => {
      result.current[1](1)
    })

    deepStrictEqual(first.calls, [])
    deepStrictEqual(second.calls, [1])
  })
})

void describe("hooks/controlled-state :: useControlledState :: edge", () => {
  void test("given [a parent value of undefined] should [return undefined, not defaultValue]", () => {
    const { result } = renderHook(() =>
      useControlledState<string | undefined>(undefined, {
        isControlled: true,
        defaultValue: "one",
      })
    )

    strictEqual(result.current[0], undefined)
  })

  void test("given [isControlled turns false after mount] should [keep reading the parent]", () => {
    const { result, rerender } = renderControlledState({
      value: 1,
      isControlled: true,
      defaultValue: 0,
    })

    rerender({ value: 2, isControlled: false, defaultValue: 0 })

    strictEqual(result.current[0], 2)
  })

  void test("given [isControlled turns true after mount] should [keep its own value]", () => {
    const { result, rerender } = renderControlledState({
      isControlled: false,
      defaultValue: 0,
    })

    rerender({ value: 9, isControlled: true, defaultValue: 0 })

    strictEqual(result.current[0], 0)
  })

  void test("given [a new defaultValue after mount] should [keep the first]", () => {
    const { result, rerender } = renderControlledState({
      isControlled: false,
      defaultValue: 1,
    })

    rerender({ isControlled: false, defaultValue: 2 })

    strictEqual(result.current[0], 1)
  })

  void test("given [a set to the newest value] should [not call onChange]", () => {
    const { onChange, calls } = buildOnChange()
    const { result } = renderControlledState({
      value: 3,
      isControlled: true,
      defaultValue: 0,
      onChange,
    })

    act(() => {
      result.current[1](3)
      result.current[1](previous => previous)
    })

    deepStrictEqual(calls, [])
  })

  void test("given [the parent ignores a change, then renders] should [build the next updater on the parent's value]", () => {
    const { onChange, calls } = buildOnChange()
    const { result, rerender } = renderControlledState({
      value: 1,
      isControlled: true,
      defaultValue: 0,
      onChange,
    })

    act(() => {
      result.current[1](5)
    })
    rerender({ value: 1, isControlled: true, defaultValue: 0, onChange })
    act(() => {
      result.current[1](previous => previous + 1)
    })

    deepStrictEqual(calls, [5, 2])
  })

  void test("given [a function as defaultValue] should [hold it, not call it]", () => {
    const greet = () => "hi"
    const { result } = renderHook(() =>
      useControlledState<() => string>(undefined, {
        isControlled: false,
        defaultValue: greet,
      })
    )

    strictEqual(result.current[0], greet)
  })

  void test("given [a function as the value, in the function form] should [hold the function]", () => {
    const greet = () => "hi"
    const { result } = renderHook(() =>
      useControlledState<() => string>(undefined, {
        isControlled: false,
        defaultValue: () => "",
      })
    )

    act(() => {
      result.current[1](() => greet)
    })

    strictEqual(result.current[0], greet)
  })
})
