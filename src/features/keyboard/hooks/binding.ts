import { useId, useLayoutEffect, useRef } from "react"

import type { KeyboardLayerContextValue } from "../context.js"
import type { Shortcuts } from "../types.js"
import type { KeyboardStore } from "../utils/store.js"

/**
 * Add a component's shortcuts to a layer, or to base, while it is mounted. A
 * key reads the newest shortcuts, so `run` may change on each render. A new
 * key or label adds them again, so the store lists the new label, and checks
 * them again for a key bound twice.
 */
const useBinding = (
  store: KeyboardStore,
  {
    shortcuts,
    layer,
  }: { shortcuts: Shortcuts | undefined; layer: KeyboardLayerContextValue }
): void => {
  const id = useId()
  const shortcutsRef = useRef(shortcuts)
  const layerId = layer?.id
  const layerName = layer?.name ?? "base"
  const signature =
    shortcuts === undefined
      ? undefined
      : Object.entries(shortcuts)
          .map(([keys, { label }]) => `${keys}\t${label}`)
          .join("\n")

  useLayoutEffect(() => {
    shortcutsRef.current = shortcuts
  })

  useLayoutEffect(
    () =>
      signature === undefined
        ? undefined
        : store.addBinding(id, {
            layerId,
            layerName,
            readShortcuts: () => shortcutsRef.current ?? {},
          }),
    [store, id, layerId, layerName, signature]
  )
}

export { useBinding }
