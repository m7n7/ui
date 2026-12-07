/**
 * The 7 gray steps of a palette, each in a dark and a light slot, eg.
 * `dark0-hard` and `light0-hard`. Down the darks runs from the darkest
 */
const PALETTE_GRAYS = ["0-hard", "0", "0-soft", "1", "2", "3", "4"] as const

/** The 7 hues of a palette, each in a dark and a light slot, eg. `dark-red` */
const PALETTE_HUES = [
  "red",
  "green",
  "yellow",
  "blue",
  "purple",
  "aqua",
  "orange",
] as const

type PaletteGray = (typeof PALETTE_GRAYS)[number]
type PaletteHue = (typeof PALETTE_HUES)[number]

/** The name of a color every theme sets, eg. `dark0-hard` or `light-red` */
type PaletteName =
  | `dark${PaletteGray}`
  | `light${PaletteGray}`
  | `dark-${PaletteHue}`
  | `light-${PaletteHue}`

/**
 * The names of the 28 colors every theme sets: the darks, the lights, the
 * dark hues, then the light hues, 7 each.
 *
 * @example
 * PALETTE_NAMES[14] // => "dark-red"
 */
const PALETTE_NAMES: readonly PaletteName[] = [
  ...PALETTE_GRAYS.map(step => `dark${step}` as const),
  ...PALETTE_GRAYS.map(step => `light${step}` as const),
  ...PALETTE_HUES.map(hue => `dark-${hue}` as const),
  ...PALETTE_HUES.map(hue => `light-${hue}` as const),
]

/**
 * Turn a palette name into its token.
 *
 * @example
 * toPaletteToken("dark-red") // => "--asd14-dark-red"
 */
const toPaletteToken = (name: string): `--asd14-${string}` => `--asd14-${name}`

export { PALETTE_GRAYS, PALETTE_HUES, PALETTE_NAMES, toPaletteToken }
export type { PaletteGray, PaletteHue, PaletteName }
