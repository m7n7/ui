import { useEffect, useMemo, useRef } from "react"
import type { FC, ReactNode } from "react"

import { KeyboardContext } from "./context.js"
import type { KeyboardContextValue, Shortcuts } from "./context.js"
import { formatShortcut, isTextField } from "./utils.js"

/** The layer every shortcut falls back to */
const BASE_LAYER = "base"

type Entry = {
  layer: string
  readShortcuts: () => Shortcuts
}

/** The handler of a key in a layer. The caller that added last wins */
const findHandler = (entries: Entry[], layer: string, key: string) =>
  entries
    .filter(entry => entry.layer === layer)
    .map(entry =>
      Object.entries(entry.readShortcuts()).find(([keys]) =>
        keys.split(",").includes(key)
      )
    )
    .findLast(match => match !== undefined)?.[1]

type KeyboardProviderProps = {
  children: ReactNode
}

/**
 * Run the shortcut of each key the user presses, outside a text field, as a
 * programmable keyboard runs the key of its active layer. The selected
 * layer's key wins. A key it lacks falls back to the `base` layer. A matched
 * key stops the browser's own action, eg. `/` typed into a field the handler
 * focuses.
 *
 * @example
 * <KeyboardProvider>
 *   <App />
 * </KeyboardProvider>
 */
const KeyboardProvider: FC<KeyboardProviderProps> = ({ children }) => {
  const entriesRef = useRef<Entry[]>([])
  const layerRef = useRef(BASE_LAYER)

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (isTextField(event.target)) {
        return
      }

      const key = formatShortcut(event)
      const handler =
        findHandler(entriesRef.current, layerRef.current, key) ??
        findHandler(entriesRef.current, BASE_LAYER, key)

      if (handler) {
        event.preventDefault()
        handler(event)
      }
    }

    window.addEventListener("keydown", handleKeyDown)

    return () => {
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [])

  const value = useMemo<KeyboardContextValue>(
    () => ({
      addShortcuts: (layer, readShortcuts) => {
        const entry = { layer, readShortcuts }
        entriesRef.current = [...entriesRef.current, entry]

        return () => {
          entriesRef.current = entriesRef.current.filter(item => item !== entry)
        }
      },
      setLayer: layer => {
        layerRef.current = layer
      },
    }),
    []
  )

  return <KeyboardContext value={value}>{children}</KeyboardContext>
}

KeyboardProvider.displayName = "ASD14KeyboardProvider"

export { KeyboardProvider }
export type { KeyboardProviderProps }
