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

/**
 * Check that a key event comes from a field that takes typed text, where a
 * key is a character and no shortcut. A checkbox is no such field.
 *
 * @example
 * isTextField(document.querySelector("textarea"))
 * // => true
 */
const isTextField = (target: EventTarget | null): boolean =>
  target instanceof HTMLElement &&
  (target.isContentEditable ||
    target instanceof HTMLTextAreaElement ||
    (target instanceof HTMLInputElement &&
      TEXT_INPUT_TYPES.has(target.getAttribute("type") ?? "")))

/**
 * Format the key of an event as a shortcut names it: the modifiers, then the
 * key, eg. `ctrl+k`. A key that types a character leaves out `shift`, which
 * typed it, eg. `?`.
 *
 * @example
 * formatShortcut(new KeyboardEvent("keydown", { key: "k", ctrlKey: true }))
 * // => "ctrl+k"
 * formatShortcut(new KeyboardEvent("keydown", { key: "?", shiftKey: true }))
 * // => "?"
 */
const formatShortcut = (event: KeyboardEvent): string => {
  const isCharacter = event.key.length === 1

  return [
    event.ctrlKey && "ctrl",
    event.altKey && "alt",
    event.shiftKey && !isCharacter && "shift",
    event.metaKey && "meta",
    event.key,
  ]
    .filter(Boolean)
    .join("+")
}

export { formatShortcut, isTextField }
