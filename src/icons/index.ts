/**
 * Glyphs by group: box pieces, shapes, arrows and ASCII. Cell Lines draws the box and block glyphs, and the shapes
 * and arrows that fonts.css lists. The text font draws the rest.
 */

import { ascii } from "./ascii.js"
import { dashedLines } from "./dashed-lines.js"
import { doubleLines } from "./double-lines.js"
import { lines } from "./lines.js"
import { navigation } from "./navigation.js"
import { shapes } from "./shapes.js"
import { status } from "./status.js"
import { ui } from "./ui.js"

const icons = {
  status,
  navigation,
  shapes,
  lines,
  doubleLines,
  dashedLines,
  ascii,
  ui,
} as const

export { icons }
