/**
 * The input types that take typed text, where a key is a character. The
 * browser reads an unknown type as `text`
 */
const TEXT_INPUT_TYPES = new Set([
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
 * key is a character and not a shortcut. A select counts: a letter picks an
 * option. A checkbox is not such a field.
 *
 * @example
 * isTextField(document.querySelector("textarea"))
 * // => true
 */
const isTextField = (target: EventTarget | null): boolean =>
  target instanceof HTMLElement &&
  (target.isContentEditable ||
    target instanceof HTMLTextAreaElement ||
    target instanceof HTMLSelectElement ||
    // The browser's reading of the type: lowercase, and `text` when unknown
    (target instanceof HTMLInputElement && TEXT_INPUT_TYPES.has(target.type)))

/** The modifiers, in the order a key lists them */
const MODIFIERS = ["ctrl", "alt", "shift", "meta"] as const

type Modifier = (typeof MODIFIERS)[number]

const isModifier = (text: string): text is Modifier =>
  MODIFIERS.some(modifier => modifier === text)

/** A letter or a digit, by its physical key, eg. `KeyK` or `Digit1` */
const LETTER_OR_DIGIT_CODE = /^(?:Key([A-Z])|Digit(\d))$/u

const LETTER = /^[a-z]$/iu

const LETTER_OR_DIGIT = /^[a-z0-9]$/iu

/**
 * Join modifiers and a name into a key, the modifiers in the order of
 * `MODIFIERS`. A character name drops `shift`, which typed it, and a letter
 * takes its case from `shift`.
 *
 * @example
 * joinKey(new Set(["shift", "ctrl"]), "k")
 * // => "ctrl+K"
 */
const joinKey = (modifiers: ReadonlySet<Modifier>, name: string): string => {
  const isCharacter = name.length === 1
  const hasShift = modifiers.has("shift")
  const casedName = LETTER.test(name)
    ? hasShift
      ? name.toUpperCase()
      : name.toLowerCase()
    : name

  return [
    ...MODIFIERS.filter(
      modifier =>
        modifiers.has(modifier) && !(modifier === "shift" && isCharacter)
    ),
    casedName,
  ].join("+")
}

/**
 * Split a key at its `+` into its modifiers and its name. The name may be `+`
 * itself, eg. `ctrl++`.
 *
 * @example
 * splitKey("ctrl++")
 * // => { modifiers: ["ctrl"], name: "+" }
 */
const splitKey = (key: string): { modifiers: string[]; name: string } => {
  const parts = key.split("+")
  // A `+` name leaves two empty parts at the end, eg. `ctrl++`
  const isPlus = key === "+" || key.endsWith("++")

  return isPlus
    ? { modifiers: parts.slice(0, -2), name: "+" }
    : { modifiers: parts.slice(0, -1), name: parts.at(-1) ?? "" }
}

/**
 * Read the name of the pressed key. The space bar is `Space`. With Alt held,
 * a letter, a digit or Space comes from the physical key: on a Mac, Option+K
 * types `˚` and Option+Space a non-breaking space, so `event.key` would never
 * be `k` or a space.
 */
// tinykeys asks the app to write `Alt+(k|KeyK)`. Read here, the app writes `alt+k`
const readName = (event: KeyboardEvent): string => {
  if (event.key === " " || (event.altKey && event.code === "Space")) {
    return "Space"
  }

  const match = event.altKey ? LETTER_OR_DIGIT_CODE.exec(event.code) : null

  return match ? (match[1] ?? match[2] ?? event.key).toLowerCase() : event.key
}

/**
 * Read the key of an event as a shortcut names it: the modifiers, as ctrl,
 * alt, shift, meta, then the name, eg. `ctrl+k`. A key that types a character
 * leaves out `shift`, which typed it, eg. `?`, and a letter keeps its case,
 * eg. `K`.
 *
 * @example
 * toKey(new KeyboardEvent("keydown", { key: "k", ctrlKey: true }))
 * // => "ctrl+k"
 * toKey(new KeyboardEvent("keydown", { key: "?", shiftKey: true }))
 * // => "?"
 */
const toKey = (event: KeyboardEvent): string =>
  joinKey(
    new Set(
      MODIFIERS.filter(
        modifier =>
          ({
            ctrl: event.ctrlKey,
            alt: event.altKey,
            shift: event.shiftKey,
            meta: event.metaKey,
          })[modifier]
      )
    ),
    readName(event)
  )

/**
 * Check the platform, for `$mod`: ⌘ on Apple's, Ctrl elsewhere.
 *
 * @example
 * isApplePlatform()
 * // => true, on a Mac
 */
const isApplePlatform = (): boolean =>
  typeof navigator !== "undefined" &&
  /Mac|iPhone|iPad|iPod/u.test(navigator.platform)

/**
 * Parse a key as a shortcut writes it into the keys `toKey` reads, so the two
 * compare equal. Modifiers come in any order and case. `$mod` is `meta` on
 * Apple's platforms, else `ctrl`. `[shift]` may or may not be held. The space
 * bar is `Space`.
 *
 * @throws {Error} When the key is empty, has spaces around it, names an
 *   unknown modifier, has no name after its modifiers, or holds Alt with a punctuation key, which a Mac cannot
 *   match: Option changes the character, and its place varies by layout
 *
 * @example
 * parseKey("$mod+k", { isApple: true })
 * // => ["meta+k"]
 * parseKey("[shift]+Tab")
 * // => ["Tab", "shift+Tab"]
 */
const parseKey = (
  key: string,
  { isApple = false }: { isApple?: boolean } = {}
): string[] => {
  if (key === "") {
    throw new Error('A key is empty, eg. a trailing comma in "e,"')
  }

  if (key.trim() !== key) {
    throw new Error(`The key "${key}" has a space around it`)
  }

  const { modifiers: rawModifiers, name: rawName } = splitKey(key)

  if (rawName === "") {
    throw new Error(`The key "${key}" has no name after its modifiers`)
  }

  const name = rawName.toLowerCase() === "space" ? "Space" : rawName
  const modifiers = new Set<Modifier>()
  let hasOptionalShift = false

  for (const part of rawModifiers.map(text => text.toLowerCase())) {
    if (part === "[shift]") {
      hasOptionalShift = true
    } else if (part === "$mod") {
      modifiers.add(isApple ? "meta" : "ctrl")
    } else if (isModifier(part)) {
      modifiers.add(part)
    } else {
      throw new Error(`The key "${key}" has an unknown modifier: "${part}"`)
    }
  }

  if (
    modifiers.has("alt") &&
    name.length === 1 &&
    !LETTER_OR_DIGIT.test(name)
  ) {
    throw new Error(
      `The key "${key}" won't match on a Mac: Option changes the character. Use a letter or a digit, eg. "alt+k"`
    )
  }

  const withoutShift = joinKey(modifiers, name)
  const withShift = joinKey(new Set([...modifiers, "shift"]), name)

  return hasOptionalShift && withShift !== withoutShift
    ? [withoutShift, withShift]
    : [withoutShift]
}

/** The modifiers as a Mac shows them, in the order its menus list them */
const APPLE_MODIFIERS: Readonly<Record<Modifier, string>> = {
  ctrl: "⌃",
  alt: "⌥",
  shift: "⇧",
  meta: "⌘",
}

const MODIFIER_NAMES: Readonly<Record<Modifier, string>> = {
  ctrl: "Ctrl",
  alt: "Alt",
  shift: "Shift",
  meta: "Meta",
}

/** The key names a person reads shorter */
const SHORT_NAMES: Readonly<Record<string, string>> = {
  Escape: "Esc",
  ArrowUp: "↑",
  ArrowDown: "↓",
  ArrowLeft: "←",
  ArrowRight: "→",
}

/**
 * Format a key, as `toKey` names it, for a person to read. Mac shows its
 * modifier symbols, others their names joined by `+`. A letter with a
 * modifier shows in capitals, with `Shift` when it is held. `isApple`
 * defaults to the platform's.
 *
 * @example
 * formatKey("Escape")
 * // => "Esc"
 * formatKey("ctrl+k")
 * // => "Ctrl+K"
 * formatKey("meta+k", { isApple: true })
 * // => "⌘K"
 * formatKey("ctrl+K")
 * // => "Ctrl+Shift+K"
 */
const formatKey = (
  key: string,
  { isApple = isApplePlatform() }: { isApple?: boolean } = {}
): string => {
  const { modifiers: names, name } = splitKey(key)
  const modifiers = new Set(names.filter(isModifier))

  // `toKey` drops `shift` from a character and sets a letter's case from it.
  // With another modifier, a capital alone would hide that Shift is held
  if (
    modifiers.size !== 0 &&
    LETTER.test(name) &&
    name === name.toUpperCase()
  ) {
    modifiers.add("shift")
  }

  const shortName =
    SHORT_NAMES[name] ??
    (modifiers.size !== 0 && LETTER.test(name) ? name.toUpperCase() : name)
  const modifierNames = MODIFIERS.filter(modifier => modifiers.has(modifier))

  return isApple
    ? [
        ...modifierNames.map(modifier => APPLE_MODIFIERS[modifier]),
        shortName,
      ].join("")
    : [
        ...modifierNames.map(modifier => MODIFIER_NAMES[modifier]),
        shortName,
      ].join("+")
}

export { formatKey, isApplePlatform, isTextField, parseKey, toKey }
export type { Modifier }
