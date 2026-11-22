import { useLocalState } from "@asd14/ui/hooks"

// Outside the hook, so `useLocalState` parses only a new stored value
const GRID_PROPS = {
  isValid: (value: unknown): value is boolean => typeof value === "boolean",
  defaultValue: false,
}

/**
 * Keep whether the grid draws over the content in `localStorage`. A stored
 * value that is not a boolean reads as false.
 *
 * @example
 * const [isGridShown, setIsGridShown] = useIsGridShown()
 *
 * <Checkbox isChecked={isGridShown} onChange={setIsGridShown}>Grid</Checkbox>
 */
const useIsGridShown = () => useLocalState("asd14-sandbox-grid", GRID_PROPS)

export { useIsGridShown }
