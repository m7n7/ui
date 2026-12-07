import { deepStrictEqual, strictEqual } from "node:assert"
import { afterEach, describe, test } from "node:test"
import { act, cleanup, render, renderHook } from "@testing-library/react"
import { memo } from "react"

import { useControlledFields } from "./controlled-fields.js"

type State = { mode: string; selectedId: string | undefined }

const DEFAULT_STATE: State = { mode: "normal", selectedId: undefined }

type HookProps = {
  value?: Partial<State>
  onChange?: (value: State) => void
}

const renderFields = (initialProps: HookProps) =>
  renderHook(
    ({ value, onChange }: HookProps) =>
      useControlledFields(value, { defaultValue: DEFAULT_STATE, onChange }),
    { initialProps }
  )

/** Build an `onChange` that keeps each value it gets */
const buildOnChange = () => {
  const calls: State[] = []

  return {
    onChange: (value: State) => {
      calls.push(value)
    },
    calls,
  }
}

// node:test has no global afterEach for @testing-library to hook into
afterEach(cleanup)

void describe("hooks/controlled-fields :: useControlledFields :: valid", () => {
  void test("given [no parent fields, a set] should [hold the new object, call onChange]", () => {
    const { onChange, calls } = buildOnChange()
    const { result } = renderFields({ onChange })

    act(() => {
      result.current[1](previous => ({ ...previous, mode: "edit" }))
    })

    deepStrictEqual(result.current[0], { mode: "edit", selectedId: undefined })
    deepStrictEqual(calls, [{ mode: "edit", selectedId: undefined }])
  })

  void test("given [a parent field] should [read it, and hold the other fields]", () => {
    const { result } = renderFields({ value: { selectedId: "a" } })

    act(() => {
      result.current[1](previous => ({ ...previous, mode: "edit" }))
    })

    deepStrictEqual(result.current[0], { mode: "edit", selectedId: "a" })
  })

  void test("given [a set of a parent field] should [call onChange, keep the parent's value]", () => {
    const { onChange, calls } = buildOnChange()
    const { result } = renderFields({ value: { selectedId: "a" }, onChange })

    act(() => {
      result.current[1](previous => ({ ...previous, selectedId: "b" }))
    })

    strictEqual(result.current[0].selectedId, "a")
    deepStrictEqual(calls, [{ mode: "normal", selectedId: "b" }])
  })

  void test("given [the parent passes a new value] should [return it]", () => {
    const { result, rerender } = renderFields({ value: { selectedId: "a" } })

    rerender({ value: { selectedId: "b" } })

    strictEqual(result.current[0].selectedId, "b")
  })
})

void describe("hooks/controlled-fields :: useControlledFields :: edge", () => {
  void test("given [a new parent object with equal fields] should [keep the identity]", () => {
    const { result, rerender } = renderFields({ value: { selectedId: "a" } })
    const first = result.current[0]

    rerender({ value: { selectedId: "a" } })

    strictEqual(result.current[0], first)
  })

  void test("given [a new parent object with equal fields] should [not render a memo child again]", () => {
    let renders = 0
    const Child = memo(({ state }: { state: State }) => {
      renders += 1

      return <p>{state.selectedId}</p>
    })
    const Parent = ({ selectedId }: { selectedId: string }) => {
      const [state] = useControlledFields(
        { selectedId },
        { defaultValue: DEFAULT_STATE }
      )

      return <Child state={state} />
    }
    const { rerender } = render(<Parent selectedId="a" />)

    rerender(<Parent selectedId="a" />)
    rerender(<Parent selectedId="a" />)
    strictEqual(renders, 1)

    rerender(<Parent selectedId="b" />)
    strictEqual(renders, 2)
  })

  void test("given [a set that returns the newest object] should [not call onChange]", () => {
    const { onChange, calls } = buildOnChange()
    const { result } = renderFields({ onChange })

    act(() => {
      result.current[1](previous => previous)
    })

    deepStrictEqual(calls, [])
  })

  void test("given [a field the parent adds after mount] should [keep it the component's]", () => {
    const { result, rerender } = renderFields({ value: {} })

    rerender({ value: { selectedId: "b" } })

    strictEqual(result.current[0].selectedId, undefined)
  })

  void test("given [two updaters before a render] should [build the second on the first]", () => {
    const { onChange, calls } = buildOnChange()
    const { result } = renderFields({ value: { selectedId: "a" }, onChange })

    act(() => {
      result.current[1](previous => ({ ...previous, mode: "edit" }))
      result.current[1](previous => ({ ...previous, selectedId: "b" }))
    })

    deepStrictEqual(calls.at(-1), { mode: "edit", selectedId: "b" })
  })

  void test("given [a new onChange on a render] should [keep the setter]", () => {
    const first = buildOnChange()
    const second = buildOnChange()
    const { result, rerender } = renderFields({ onChange: first.onChange })
    const [, setValue] = result.current

    rerender({ onChange: second.onChange })
    strictEqual(result.current[1], setValue)

    act(() => {
      result.current[1](previous => ({ ...previous, mode: "edit" }))
    })

    deepStrictEqual(first.calls, [])
    strictEqual(second.calls.length, 1)
  })
})
