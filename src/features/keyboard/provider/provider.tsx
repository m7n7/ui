import { useEffect, useMemo, useState } from "react"
import type { FC, ReactNode } from "react"

import { isApplePlatform, isTextField, toKey } from "../../../utils/keys.js"
import { KeyboardContext } from "../context.js"
import type { KeyboardContextValue } from "../context.js"
import { buildKeyboardStore, toActiveShortcuts } from "../utils/store.js"

type KeyboardProviderProps = {
  children: ReactNode
  /**
   * Whether each layer draws a dotted outline, with its name on it. The
   * active layer's outline is in the accent color
   *
   * @default false
   */
  areLayersVisible?: boolean
}

/**
 * Run the shortcut of each key the user presses: the active layer's, else
 * base's. It tracks the active layer. A key in a text field types, and a key
 * the page already handled, by `defaultPrevented`, does not run a shortcut.
 *
 * @example
 * <KeyboardProvider>
 *   <App />
 *   <KeyBar />
 * </KeyboardProvider>
 *
 * @see {@link KeyboardLayer} for a part of the page with its own shortcuts
 */
const KeyboardProvider: FC<KeyboardProviderProps> = ({
  children,
  areLayersVisible = false,
}) => {
  const [store] = useState(() =>
    buildKeyboardStore({ isApple: isApplePlatform() })
  )

  // On `window`, after the page's own handlers and the layers', so a key they
  // handled is seen as `defaultPrevented`, and a press a layer claimed as
  // claimed
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || isTextField(event.target)) {
        return
      }

      const key = toKey(event)
      const shortcut = toActiveShortcuts(store.getState()).find(entry =>
        entry.keys.includes(key)
      )

      if (shortcut !== undefined) {
        event.preventDefault()
        shortcut.run(event)
      }
    }

    // Focus or a press no layer claimed, eg. on a page link or the page's
    // margin, makes base active
    const activateBase = (event: Event) => {
      if (!store.isClaimed(event)) {
        store.activate(undefined)
      }
    }

    // A press decides the layer. The focus it moves does not: a pressed
    // element that cannot take the focus gives it to its nearest focusable
    // parent, which may sit outside every layer, eg. a tab panel
    let isPressing = false

    const handlePointerDown = (event: PointerEvent) => {
      isPressing = true
      activateBase(event)
    }
    const handlePointerEnd = () => {
      isPressing = false
    }
    const handleFocusIn = (event: FocusEvent) => {
      if (!isPressing) {
        activateBase(event)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    window.addEventListener("pointerdown", handlePointerDown)
    window.addEventListener("pointerup", handlePointerEnd)
    window.addEventListener("pointercancel", handlePointerEnd)
    // A release outside the window sends no `pointerup`
    window.addEventListener("blur", handlePointerEnd)
    window.addEventListener("focusin", handleFocusIn)

    return () => {
      window.removeEventListener("keydown", handleKeyDown)
      window.removeEventListener("pointerdown", handlePointerDown)
      window.removeEventListener("pointerup", handlePointerEnd)
      window.removeEventListener("pointercancel", handlePointerEnd)
      window.removeEventListener("blur", handlePointerEnd)
      window.removeEventListener("focusin", handleFocusIn)
    }
  }, [store])

  const value = useMemo<KeyboardContextValue>(
    () => ({
      store,
      areLayersVisible,
    }),
    [store, areLayersVisible]
  )

  return <KeyboardContext value={value}>{children}</KeyboardContext>
}

KeyboardProvider.displayName = "ASD14KeyboardProvider"

export { KeyboardProvider }
export type { KeyboardProviderProps }
