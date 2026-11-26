/**
 * Glyphs by set: box pieces, shapes and arrows. Cell Lines draws the box and
 * block glyphs, and the shapes and arrows that fonts.css lists. The text font
 * draws the rest.
 */

import { dashedLines } from "./dashed-lines.js"
import { doubleLines } from "./double-lines.js"
import { lines } from "./lines.js"
import { navigation } from "./navigation.js"
import { shapes } from "./shapes.js"

const glyphs = {
  navigation,
  shapes,
  lines,
  doubleLines,
  dashedLines,
} as const

export { glyphs }
