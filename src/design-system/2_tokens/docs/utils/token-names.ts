import {
  PALETTE_GRAYS,
  PALETTE_HUES,
  toPaletteToken,
} from "../../../../utils/palette.ts"

const ROLES = [
  "accent",
  "success",
  "warning",
  "error",
  "info",
  "important",
] as const

// The surfaces text sits on, and the text colors, for the contrast tables.
// The other `bg-*` and `fg-*` fill a part or a state, eg. `bg-inset` and
// `bg-hover`
const SURFACES = ["overlay", "primary", "secondary", "tertiary"].map(
  step => `--asd14-bg-${step}`
)
const TEXTS = ["primary", "secondary", "tertiary", "muted"].map(
  step => `--asd14-fg-${step}`
)

// The 28 colors every theme sets, with the same names. Down the darks, then
// down the lights, runs from the darkest color to the brightest
const DARKS = PALETTE_GRAYS.map(step => toPaletteToken(`dark${step}`))
const LIGHTS = PALETTE_GRAYS.map(step =>
  toPaletteToken(`light${step}`)
).toReversed()
const DARK_HUES = PALETTE_HUES.map(hue => toPaletteToken(`dark-${hue}`))
const LIGHT_HUES = PALETTE_HUES.map(hue => toPaletteToken(`light-${hue}`))

export { DARK_HUES, DARKS, LIGHT_HUES, LIGHTS, ROLES, SURFACES, TEXTS }
