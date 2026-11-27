import { useCallback, useMemo, useSyncExternalStore } from "react"

import {
  readFromStorage,
  subscribeToStorage,
  writeToStorage,
} from "../../utils/local-storage.js"
import { parseJson } from "../../utils/parse-json.js"
import type { ParseJsonProps } from "../../utils/parse-json.js"
import { useDeepMemo } from "../deep-memo/deep-memo.js"

/**
 * The server has no localStorage. Return `undefined`, so the hook returns
 * `defaultValue` until React hydrates.
 */
const getServerSnapshot = () => undefined

/**
 * Keep a value across tab reloads and browser restarts.
 *
 * It works like `useState`, kept in localStorage under `key`. Every hook
 * with the same `key` shares one value, in this tab and in the others.
 *
 * @example
 * ```tsx
 * const [isModalOpen, setIsModalOpen] = useLocalState("modal-open", {
 *   isValid: value => typeof value === "boolean",
 *   defaultValue: true,
 * })
 *
 * setIsModalOpen(false)
 * setIsModalOpen(undefined) // back to open
 *
 * // Inline props of an object value keep the value's identity
 * const [settings] = useLocalState("settings", {
 *   isValid: isSettings,
 *   defaultValue: { language: "en" },
 * })
 * ```
 */
const useLocalState = <T>(
  key: string,
  { isValid, defaultValue }: ParseJsonProps<T>
): readonly [T, (value: T | undefined) => void] => {
  const subscribe = useCallback(
    (listener: () => void) => subscribeToStorage(key, listener),
    [key]
  )

  // The stored string is the snapshot. A parsed object is new on each read, so
  // React would re-render forever
  const stored = useSyncExternalStore(
    subscribe,
    () => readFromStorage(key),
    getServerSnapshot
  )

  // Parse again when the stored string, `isValid` or `defaultValue` changes
  const parsed = useMemo(
    () => parseJson(stored, { isValid, defaultValue }),
    [stored, isValid, defaultValue]
  )

  // A deep-equal parse returns the earlier object, so inline props keep the
  // value's identity
  const value = useDeepMemo(() => parsed, [parsed])

  const setValue = useCallback(
    (nextValue: T | undefined) => {
      writeToStorage(key, nextValue)
    },
    [key]
  )

  return [value, setValue]
}

export { useLocalState }
