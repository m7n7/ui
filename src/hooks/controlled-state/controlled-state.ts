import { useCallback, useLayoutEffect, useRef, useState } from "react"

/** A new value, or a function that takes the newest value and returns the new one */
type ControlledUpdate<T> = T | ((previous: T) => T)

type UseControlledStateProps<T> = {
  /**
   * Whether the parent holds the value. Pass `"value" in props`, not
   * `props.value !== undefined`, so `value={undefined}` still means the
   * parent holds it, eg. a select with no option picked
   */
  isControlled: boolean
  /** The value the component holds at first, when the parent does not */
  defaultValue: T
  /** Called with each new value, whoever holds it */
  onChange?: (value: T) => void
}

type UseControlledStateResult<T> = readonly [
  /** The parent's value while the parent holds it, else the component's */
  value: T,
  /** Store a new value, or pass a function that gets the newest one. It calls `onChange` */
  setValue: (update: ControlledUpdate<T>) => void,
]

/**
 * Hold a value in the component, or read it from the parent. A change calls
 * `onChange` either way.
 *
 * - With `isControlled: false`, the component holds the value, starting at
 *   `defaultValue`
 * - With `isControlled: true`, the parent holds the value, even an `undefined`
 *   one. `setValue` only calls `onChange`. The value changes only when the
 *   parent passes the new one
 * - The first render decides who holds the value. A later `isControlled` or
 *   `defaultValue` changes nothing, as with `useState`
 * - `setValue` keeps its identity across renders, and calls the newest
 *   `onChange`
 * - A function passed to `setValue` gets the newest value, so two changes
 *   before a render both apply
 * - `setValue` skips `onChange` when the new value equals the newest one, by
 *   `Object.is`
 * - To hold a function as the value, pass it as is to `defaultValue`, but wrap
 *   it in `setValue(() => fn)`. `setValue(fn)` calls `fn` as an updater
 *
 * @example
 * const Counter = (props: { value?: number; onChange?: (value: number) => void }) => {
 *   const [count, setCount] = useControlledState(props.value, {
 *     isControlled: "value" in props,
 *     defaultValue: 0,
 *     onChange: props.onChange,
 *   })
 *
 *   return <Button onClick={() => setCount(previous => previous + 1)}>{count}</Button>
 * }
 *
 * @see {@link useLocalState} for a value kept in localStorage
 */
const useControlledState = <T>(
  value: T | undefined,
  {
    isControlled: isControlledNow,
    defaultValue,
    onChange,
  }: UseControlledStateProps<T>
): UseControlledStateResult<T> => {
  const [isControlled] = useState(isControlledNow)
  // Pass functions to `useState` and `setOwnValue`, so React holds a function
  // value instead of calling it as an initializer or an updater
  const [ownValue, setOwnValue] = useState(() => defaultValue)
  // TypeScript cannot narrow `value` from the caller's `isControlled`, so cast.
  // `value` is `undefined` only when `T` includes it, eg. no option picked
  const current = isControlled ? (value as typeof defaultValue) : ownValue

  // Refs to the newest value, a change not yet rendered included, and to the
  // newest `onChange`. They let `setValue` keep its identity
  const latestRef = useRef(current)
  const onChangeRef = useRef(onChange)

  useLayoutEffect(() => {
    latestRef.current = current
    onChangeRef.current = onChange
  })

  const setValue = useCallback(
    (update: ControlledUpdate<typeof current>) => {
      const next =
        typeof update === "function"
          ? (update as (previous: typeof current) => typeof current)(
              latestRef.current
            )
          : update

      if (Object.is(next, latestRef.current)) {
        return
      }

      latestRef.current = next
      if (!isControlled) {
        setOwnValue(() => next)
      }
      onChangeRef.current?.(next)
    },
    [isControlled]
  )

  return [current, setValue] as const
}

export { useControlledState }
export type {
  ControlledUpdate,
  UseControlledStateProps,
  UseControlledStateResult,
}
