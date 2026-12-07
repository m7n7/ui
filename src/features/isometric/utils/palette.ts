import type { ColorOption } from "../../../components/color-select/color-select.js"
import { PALETTE_NAMES, toPaletteToken } from "../../../utils/palette.js"

/**
 * The palette tokens a setting offers, as `ColorSelect` options, in rows of 7:
 * the darks, the lights, the dark hues and the light hues.
 *
 * @example
 * PALETTE_OPTIONS[14]
 * // => { color: "var(--asd14-dark-red)", label: "dark-red" }
 */
const PALETTE_OPTIONS: ColorOption[] = PALETTE_NAMES.map(name => ({
  color: `var(${toPaletteToken(name)})`,
  label: name,
}))

export { PALETTE_OPTIONS }
