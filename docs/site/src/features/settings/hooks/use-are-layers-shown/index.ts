import { useLocalState } from "@asd14/ui/hooks"

// Outside the hook, so `useLocalState` parses only a new stored value
const LAYERS_PROPS = {
  isValid: (value: unknown): value is boolean => typeof value === "boolean",
  defaultValue: false,
}

/**
 * Keep whether each keyboard layer draws its outline and name in
 * `localStorage`. A stored value that is not a boolean reads as false. Each
 * call reads the same value: a change in one re-renders the others.
 *
 * @example
 * const [areLayersShown, setAreLayersShown] = useAreLayersShown()
 *
 * <KeyboardProvider areLayersVisible={areLayersShown}>…</KeyboardProvider>
 */
const useAreLayersShown = () =>
  useLocalState("asd14-sandbox-keyboard-layers", LAYERS_PROPS)

export { useAreLayersShown }
