import { createContext } from "react"

import type { KeyboardStore } from "./utils/store.js"

type KeyboardContextValue = {
  store: KeyboardStore
  /** Whether each layer draws its outline and name */
  areLayersVisible: boolean
}

/** `undefined` outside `KeyboardProvider`, so the hooks can tell */
const KeyboardContext = createContext<KeyboardContextValue | undefined>(
  undefined
)

/** The nearest layer, `undefined` outside every layer: base */
type KeyboardLayerContextValue = { id: string; name: string } | undefined

const KeyboardLayerContext = createContext<KeyboardLayerContextValue>(undefined)

/**
 * Return the provider's context.
 *
 * @throws {Error} Outside a `KeyboardProvider`
 */
const getKeyboardContext = (
  context: KeyboardContextValue | undefined
): KeyboardContextValue => {
  if (context === undefined) {
    throw new Error("The keyboard needs a KeyboardProvider above it")
  }

  return context
}

export { KeyboardContext, KeyboardLayerContext, getKeyboardContext }
export type { KeyboardContextValue, KeyboardLayerContextValue }
