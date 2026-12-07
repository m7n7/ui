import { useLayoutEffect, useState } from "react"
import type { DependencyList } from "react"

import { findCustomPropertyNames } from "./utils.js"

type UseCSSVariablesFn = (
  /** The element to read the values on. Nothing to read while it is `null` */
  element: Element | null | undefined,
  props: {
    /** The start of the names to read, eg. `--asd14-color-` */
    prefix: string
    /**
     * The values the CSS depends on, eg. the theme. A change of CSS does not
     * render a component, so the hook reads again when one of them changes
     *
     * @default []
     */
    deps?: DependencyList
  }
) => Record<string, string>

/**
 * Read the computed value of each custom property whose name starts with a
 * prefix, on an element. It finds the names in the style sheets of the
 * document, and leaves out a property with no value on the element. It reads
 * again after layout, when the element or one of `deps` changes, so the values
 * match the DOM of the same commit.
 *
 * @example
 * const [element, setElement] = useState<HTMLElement | null>(null)
 * const colors = useCSSVariables(element, {
 *   prefix: "--asd14-color-",
 *   deps: [theme],
 * })
 *
 * <div ref={setElement}>{colors["--asd14-color-accent"]}</div>
 * // => "#d65d0e"
 */
const useCSSVariables: UseCSSVariablesFn = (element, { prefix, deps = [] }) => {
  const [values, setValues] = useState<Record<string, string>>({})

  useLayoutEffect(
    () => {
      if (!element) return

      const style = getComputedStyle(element)
      const next: Record<string, string> = {}

      for (const name of findCustomPropertyNames(prefix)) {
        const value = style.getPropertyValue(name).trim()

        if (value !== "") next[name] = value
      }

      setValues(next)
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps -- the caller's deps
    [element, prefix, ...deps]
  )

  return values
}

export { useCSSVariables }
export type { UseCSSVariablesFn }
