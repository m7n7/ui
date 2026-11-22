import { useMemo, useState } from "react"
import type { DependencyList } from "react"

import { isDeepEqual } from "../../utils/is-deep-equal.js"

/**
 * Memoize a value like `useMemo`, and compare `deps` deep. A new but
 * deep-equal `deps` array returns the earlier value.
 *
 * @example
 * ```tsx
 * const Settings: FC<{ raw: string }> = ({ raw }) => {
 *   // `{ raw }` is a new object on each render, the parse runs once
 *   const settings = useDeepMemo(() => JSON.parse(raw), [{ raw }])
 *
 *   return <p>{settings.language}</p>
 * }
 * ```
 */
const useDeepMemo = <T>(fn: () => T, deps: DependencyList): T => {
  // Store the deps in state and set them during render, only when they differ
  // deeply. React re-renders at once, with no effect and no ref write
  const [stableDeps, setStableDeps] = useState(deps)

  let currentDeps = stableDeps
  if (!isDeepEqual(deps, stableDeps)) {
    setStableDeps(deps)
    currentDeps = deps
  }

  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useMemo(fn, currentDeps)
}

export { useDeepMemo }
