import { useCallback } from "react"
import type { Ref, RefCallback } from "react"

/**
 * The refs to join, each a `useRef` object or a ref callback. It skips
 * `undefined`, eg. the ref of a parent that passed none
 */
type UseMergedRefProps<T> = readonly (Ref<T> | undefined)[]

/**
 * Pass it to the element. It gives the element to each ref, and `null` when
 * the element leaves
 */
type UseMergedRefResult<T> = RefCallback<T>

/**
 * Join refs into one, for an element that several hooks need. Each ref gets
 * the element, and `null` when it leaves.
 *
 * Pass refs that keep their identity across renders, eg. a `useRef` or a
 * hook's ref callback, so the joined ref keeps its own.
 *
 * @example
 * const [size, sizeRef] = useElementSize()
 * const [, dragRef] = useDragGesture({ onMove })
 * <div ref={useMergedRef(sizeRef, dragRef)} />
 *
 * @see {@link useElementSize} to measure an element
 * @see {@link useDragGesture} to drag on an element
 */
const useMergedRef = <T>(
  ...targets: UseMergedRefProps<T>
): UseMergedRefResult<T> =>
  useCallback(
    (element: T | null) => {
      for (const ref of targets) {
        if (typeof ref === "function") {
          ref(element)
        } else if (ref !== null && ref !== undefined) {
          ref.current = element
        }
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps -- the refs are the deps
    targets
  )

export { useMergedRef }
export type { UseMergedRefProps, UseMergedRefResult }
