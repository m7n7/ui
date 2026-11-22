import { useEffect, useEffectEvent } from "react"

/** The input types that take typed text, where a key is a character */
const TEXT_INPUT_TYPES = new Set([
  "",
  "text",
  "search",
  "email",
  "url",
  "tel",
  "password",
  "number",
  "date",
  "datetime-local",
  "month",
  "time",
  "week",
])

const isTextField = (target: EventTarget | null): boolean =>
  target instanceof HTMLElement &&
  (target.isContentEditable ||
    target instanceof HTMLTextAreaElement ||
    (target instanceof HTMLInputElement &&
      TEXT_INPUT_TYPES.has(target.getAttribute("type") ?? "")))

/**
 * Call `onPress` when the user presses a key that `isShortcut` accepts,
 * outside a text field. It stops the browser's own action of the key.
 *
 * @example
 * // Outside the component, so the listener stays the same
 * const isSaveKey = (event: KeyboardEvent) =>
 *   event.key === "s" && event.ctrlKey
 *
 * useShortcut(isSaveKey, () => {
 *   save()
 * })
 */
const useShortcut = (
  isShortcut: (event: KeyboardEvent) => boolean,
  onPress: () => void
) => {
  // A caller often passes a new function on each render. The listener calls
  // the latest one, and a new function does not re-add it
  const handlePress = useEffectEvent(onPress)

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (isShortcut(event) && !isTextField(event.target)) {
        event.preventDefault()
        handlePress()
      }
    }

    window.addEventListener("keydown", handleKeyDown)

    return () => {
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [isShortcut])
}

export { useShortcut }
