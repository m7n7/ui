import type { ParseJsonProps } from "../../../utils/parse-json.js"

/** The code fonts, each on the grid of cells. They set the code and the whole UI */
const CODE_FONTS = ["monaspace-neon", "jetbrains-mono", "fira-code"] as const

/** The fonts of the prose and the headings: the code fonts and Inter, which is proportional */
const PROSE_FONTS = [...CODE_FONTS, "inter"] as const

type CodeFont = (typeof CODE_FONTS)[number]

type ProseFont = (typeof PROSE_FONTS)[number]

/** The name of each font, as a UI shows it */
const FONT_LABELS: Record<ProseFont, string> = {
  "monaspace-neon": "Monaspace Neon",
  "jetbrains-mono": "JetBrains Mono",
  "fira-code": "Fira Code",
  "inter": "Inter",
}

/** A font the provider offers */
type AvailableFont<TFont extends ProseFont = ProseFont> = {
  /** The font, eg. `"fira-code"` */
  name: TFont
  /** Its name as a UI shows it, eg. "Fira Code" */
  label: string
}

/**
 * Pair each font with its label, in order.
 *
 * @example
 * toAvailableFonts(["inter"]) // => [{ name: "inter", label: "Inter" }]
 */
const toAvailableFonts = <TFont extends ProseFont>(
  names: readonly TFont[]
): AvailableFont<TFont>[] =>
  names.map(name => ({ name, label: FONT_LABELS[name] }))

/**
 * Check that a value is a code font, eg. one read from storage or a form.
 *
 * @example
 * isCodeFont("fira-code") // => true
 * isCodeFont("inter") // => false, Inter is a prose font only
 */
const isCodeFont = (value: unknown): value is CodeFont =>
  CODE_FONTS.some(font => font === value)

/**
 * Check that a value is a prose font: a code font or Inter.
 *
 * @example
 * isProseFont("inter") // => true
 */
const isProseFont = (value: unknown): value is ProseFont =>
  PROSE_FONTS.some(font => font === value)

/** One key per font, so a font that is no longer allowed resets only itself */
const CODE_FONT_KEY = "asd14-code-font"
const BODY_FONT_KEY = "asd14-body-font"
const HEADING_FONT_KEY = "asd14-heading-font"

/**
 * Build the props that read the stored code font. A font that is no longer one
 * of `availableCodeFonts` reads as `defaultCodeFont`.
 *
 * @example
 * toCodeFontProps("fira-code", ["fira-code"]).defaultValue // => "fira-code"
 */
const toCodeFontProps = (
  defaultCodeFont: CodeFont,
  availableCodeFonts: readonly CodeFont[]
): ParseJsonProps<CodeFont> => ({
  isValid: (value): value is CodeFont =>
    isCodeFont(value) && availableCodeFonts.includes(value),
  defaultValue: defaultCodeFont,
})

/**
 * Build the props that read a stored prose font. No stored value is the code
 * font, and so is a font that is no longer one of `availableProseFonts`.
 *
 * @example
 * toProseFontProps(["inter"]).defaultValue // => undefined
 */
const toProseFontProps = (
  availableProseFonts: readonly ProseFont[]
): ParseJsonProps<ProseFont | undefined> => ({
  isValid: (value): value is ProseFont | undefined =>
    value === undefined ||
    (isProseFont(value) && availableProseFonts.includes(value)),
  defaultValue: undefined,
})

export {
  BODY_FONT_KEY,
  CODE_FONTS,
  CODE_FONT_KEY,
  HEADING_FONT_KEY,
  PROSE_FONTS,
  isCodeFont,
  isProseFont,
  toAvailableFonts,
  toCodeFontProps,
  toProseFontProps,
}
export type { AvailableFont, CodeFont, ProseFont }
