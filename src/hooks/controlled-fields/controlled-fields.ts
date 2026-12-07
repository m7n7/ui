import { useCallback, useLayoutEffect, useMemo, useRef, useState } from "react"

import type { ControlledUpdate } from "../controlled-state/controlled-state.js"
import { useDeepMemo } from "../deep-memo/deep-memo.js"

type UseControlledFieldsProps<T> = {
  /** The whole object the component holds at first, the parent's fields aside */
  defaultValue: T
  /** Called with each new whole object, whoever holds each field */
  onChange?: (value: T) => void
}

type UseControlledFieldsResult<T> = readonly [
  /** The whole object: the parent's fields over the component's own */
  value: T,
  /** Store a new whole object, or pass a function that gets the newest one. It calls `onChange` */
  setValue: (update: ControlledUpdate<T>) => void,
]

/**
 * Hold an object in the component, and read each field the parent passes
 * from the parent. A change calls `onChange` with the whole new object.
 *
 * - A field in `value` at the first render is the parent's, even an
 *   `undefined` one. Every other field is the component's own. A field the
 *   parent adds later stays the component's, as with `useState`
 * - `setValue` stores the whole new object and calls `onChange`. A parent's
 *   field changes only when the parent passes the new one
 * - A parent that passes a new object with equal fields, eg. `{{ id }}` on
 *   each render, keeps the returned object's identity, so a memo child does
 *   not render again
 * - `setValue` keeps its identity across renders, and calls the newest
 *   `onChange`. A function passed to it gets the newest object
 * - `setValue` skips `onChange` when the new object is the newest one, by
 *   `Object.is`, eg. a reducer that returns its state unchanged
 *
 * @example
 * const Workspace = (props: { state?: Partial<State>; onStateChange?: (state: State) => void }) => {
 *   const [state, setState] = useControlledFields(props.state, {
 *     defaultValue: { mode: "normal", selectedId: undefined },
 *     onChange: props.onStateChange,
 *   })
 *   // …
 * }
 *
 * <Workspace state={{ selectedId }} onStateChange={next => setSelectedId(next.selectedId)} />
 * // => `selectedId` is the parent's, `mode` the workspace's own
 *
 * @see {@link useControlledState} for one value, the parent's or the component's
 */
const useControlledFields = <T extends object>(
  value: Partial<T> | undefined,
  { defaultValue, onChange }: UseControlledFieldsProps<T>
): UseControlledFieldsResult<T> => {
  // The first render decides which fields are the parent's
  const [controlledKeys] = useState(() => Object.keys(value ?? {}))
  // A function to `useState`, so React does not call a function value
  const [ownValue, setOwnValue] = useState(() => defaultValue)
  // Deeply equal fields keep the first object, so `current` keeps its identity
  const parentValue = useDeepMemo(() => value, [value])

  const current = useMemo(() => {
    if (controlledKeys.length === 0 || parentValue === undefined) {
      return ownValue
    }

    const parentFields = Object.fromEntries(
      controlledKeys
        .filter(key => key in parentValue)
        .map(key => [key, parentValue[key as keyof typeof parentValue]])
    )

    return { ...ownValue, ...parentFields }
  }, [controlledKeys, ownValue, parentValue])

  // Refs to the newest object, a change not yet rendered included, and to the
  // newest `onChange`. They let `setValue` keep its identity
  const latestRef = useRef(current)
  const onChangeRef = useRef(onChange)

  useLayoutEffect(() => {
    latestRef.current = current
    onChangeRef.current = onChange
  })

  const setValue = useCallback((update: ControlledUpdate<typeof current>) => {
    const next =
      typeof update === "function" ? update(latestRef.current) : update

    if (Object.is(next, latestRef.current)) {
      return
    }

    latestRef.current = next
    // The whole object: the component's fields change, the parent's wait for
    // the parent
    setOwnValue(() => next)
    onChangeRef.current?.(next)
  }, [])

  return [current, setValue] as const
}

export { useControlledFields }
export type { UseControlledFieldsProps, UseControlledFieldsResult }
