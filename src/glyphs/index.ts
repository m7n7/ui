/**
 * Glyphs by set: box pieces, shapes and arrows. Cell Lines draws the box and
 * block glyphs, and the shapes and arrows that fonts.css lists. The text font
 * draws the rest.
 */

import { DASHED_LINES } from "./dashed-lines.js"
import { DOUBLE_LINES } from "./double-lines.js"
import { LINES } from "./lines.js"
import { NAVIGATION } from "./navigation.js"
import { SHAPES } from "./shapes.js"

const GLYPHS = {
  navigation: NAVIGATION,
  shapes: SHAPES,
  lines: LINES,
  doubleLines: DOUBLE_LINES,
  dashedLines: DASHED_LINES,
} as const

export { GLYPHS }
