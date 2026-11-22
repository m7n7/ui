/**
 * Write the glyphs and the tables of an SFNT font, with opentype.js.
 */

import { Glyph, Path } from "opentype.js/dist/opentype.mjs"

import type { Point } from "./outline.ts"

/**
 * Convert closed polygons into a path.
 */
const toPolygonPath = (contours: Point[][]): Path => {
  const glyphPath = new Path()
  for (const contour of contours) {
    contour.forEach((point, index) => {
      if (index === 0) {
        glyphPath.moveTo(point.x, point.y)
      } else {
        glyphPath.lineTo(point.x, point.y)
      }
    })
    glyphPath.close()
  }
  return glyphPath
}

/**
 * Convert a width into the blank `.notdef` glyph that leads every font.
 */
const toNotdefGlyph = (advanceWidth: number): Glyph =>
  new Glyph({
    name: ".notdef",
    advanceWidth,
    path: new Path(),
  })

/**
 * Set the created and modified time in the `head` table of an SFNT font. The
 * checksums go stale, and wawoff2 recomputes them when it compresses the font.
 *
 * @throws {RangeError} When the font has no `head` table
 */
const toFixedTimeSfnt = (sfnt: Uint8Array, time: number): Uint8Array => {
  const bytes = new Uint8Array(sfnt)
  const view = new DataView(bytes.buffer)
  // Seconds since 1904-01-01, the epoch of the `head` table
  const seconds = BigInt(Math.round(time / 1000) + 2_082_844_800)
  for (let index = 0; index < view.getUint16(4); index += 1) {
    const record = 12 + index * 16
    if (
      String.fromCodePoint(...bytes.subarray(record, record + 4)) === "head"
    ) {
      const head = view.getUint32(record + 8)
      view.setBigUint64(head + 20, seconds)
      view.setBigUint64(head + 28, seconds)
      return bytes
    }
  }
  throw new RangeError("The font has no head table")
}

export { toFixedTimeSfnt, toNotdefGlyph, toPolygonPath }
