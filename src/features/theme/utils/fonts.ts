import type { ParseJsonProps } from "../../../utils/parse-json.js"

/** The code fonts, each on the grid of cells. They set the code and the whole UI */
const CODE_FONTS = ["monaspace-neon", "jetbrains-mono", "fira-code"] as const

/** The fonts of the prose and the headings: the code fonts and Inter, which is proportional */
const PROSE_FONTS = [...CODE_FONTS, "inter"] as const

type CodeFont = (typeof CODE_FONTS)[number]

type ProseFont = (typeof PROSE_FONTS)[number]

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

const CODE_FONT_PROPS: ParseJsonProps<CodeFont> = {
  isValid: isCodeFont,
  defaultValue: "monaspace-neon",
}

/** No stored value is the code font */
const PROSE_FONT_PROPS: ParseJsonProps<ProseFont | undefined> = {
  isValid: (value): value is ProseFont | undefined =>
    value === undefined || isProseFont(value),
  defaultValue: undefined,
}

export {
  BODY_FONT_KEY,
  CODE_FONTS,
  CODE_FONT_KEY,
  CODE_FONT_PROPS,
  HEADING_FONT_KEY,
  PROSE_FONTS,
  PROSE_FONT_PROPS,
  isCodeFont,
  isProseFont,
}
export type { CodeFont, ProseFont }
