const STEPS = ["0-hard", "0", "0-soft", "1", "2", "3", "4"] as const

const HUES = [
  "red",
  "green",
  "yellow",
  "blue",
  "purple",
  "aqua",
  "orange",
] as const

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
const DARKS = STEPS.map(step => `--asd14-dark${step}`)
const LIGHTS = STEPS.map(step => `--asd14-light${step}`).toReversed()
const DARK_HUES = HUES.map(hue => `--asd14-dark-${hue}`)
const LIGHT_HUES = HUES.map(hue => `--asd14-light-${hue}`)

export { DARK_HUES, DARKS, HUES, LIGHT_HUES, LIGHTS, ROLES, SURFACES, TEXTS }
